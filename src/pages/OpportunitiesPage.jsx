import { useMemo, useState } from 'react'
import { Info, Search } from 'lucide-react'
import usePageMetadata from '../hooks/usePageMetadata.js'
import HowItWorks from '../components/opportunities/HowItWorks.jsx'
import OpportunityCTA from '../components/opportunities/OpportunityCTA.jsx'
import OpportunityCard from '../components/opportunities/OpportunityCard.jsx'
import OpportunityCategories from '../components/opportunities/OpportunityCategories.jsx'
import OpportunityDetailsDialog from '../components/opportunities/OpportunityDetailsDialog.jsx'
import OpportunityFilters from '../components/opportunities/OpportunityFilters.jsx'
import OpportunityHero from '../components/opportunities/OpportunityHero.jsx'
import {
  illustrativeOpportunities,
  opportunityCategories,
  opportunityTypes,
} from '../data/opportunities.js'
import './OpportunitiesPage.css'

function OpportunitiesPage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('')
  const [activeType, setActiveType] = useState('')
  const [selectedOpportunity, setSelectedOpportunity] = useState(null)

  const filteredOpportunities = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()

    return illustrativeOpportunities.filter((opportunity) => {
      const matchesSearch =
        !searchTerm ||
        [
          opportunity.title,
          opportunity.description,
          opportunity.fullDescription,
          opportunity.category,
        ].some((value) => value.toLowerCase().includes(searchTerm))
      const matchesCategory =
        !activeCategory || opportunity.category === activeCategory
      const matchesType = !activeType || opportunity.type === activeType

      return matchesSearch && matchesCategory && matchesType
    })
  }, [activeCategory, activeType, query])

  const hasFilters = Boolean(
    query.trim() || activeCategory || activeType,
  )

  usePageMetadata(
    'Opportunities | InteractUp',
    'Explore illustrative opportunities across competitions, internships, entrepreneurship, leadership, networking, and innovation.',
  )

  function clearFilters() {
    setQuery('')
    setActiveCategory('')
    setActiveType('')
  }

  return (
    <div className="opportunities-page">
      <OpportunityHero onQueryChange={setQuery} query={query} />
      <OpportunityCategories
        activeCategory={activeCategory}
        categories={opportunityCategories}
        onCategoryChange={setActiveCategory}
      />

      <section
        aria-labelledby="opportunity-results-title"
        className="opportunity-results-section"
        id="opportunity-results"
      >
        <div className="container">
          <div className="opportunity-results-heading">
            <div>
              <p className="opportunity-section-index">
                02 / OPPORTUNITY EXPLORER
              </p>
              <h2 id="opportunity-results-title">
                Find an experience
                <br />
                to explore.
              </h2>
            </div>
            <p className="opportunity-results-intro">
              Browse by interest or search for a starting point. These sample
              entries demonstrate the experience; they are not verified open
              opportunities.
            </p>
          </div>

          <OpportunityFilters
            activeCategory={activeCategory}
            activeType={activeType}
            filteredCount={filteredOpportunities.length}
            hasFilters={hasFilters}
            onClearFilters={clearFilters}
            onTypeChange={setActiveType}
            totalCount={illustrativeOpportunities.length}
            types={opportunityTypes}
          />

          <p className="opportunity-demo-notice" role="note">
            <Info aria-hidden="true" size={18} />
            Every listing below is an illustrative demo, not a live or verified
            opportunity.
          </p>

          {filteredOpportunities.length > 0 ? (
            <div className="opportunity-results-grid">
              {filteredOpportunities.map((opportunity) => (
                <OpportunityCard
                  key={opportunity.id}
                  onDetails={setSelectedOpportunity}
                  opportunity={opportunity}
                />
              ))}
            </div>
          ) : (
            <div aria-live="polite" className="opportunity-empty-state">
              <span className="empty-state-mark" aria-hidden="true">
                <Search size={22} />
              </span>
              <h3>No matching demos found</h3>
              <p>
                Try a different keyword or remove a filter to see more
                illustrative experiences.
              </p>
              <button
                className="empty-state-reset"
                onClick={clearFilters}
                type="button"
              >
                Clear search and filters
              </button>
            </div>
          )}
        </div>
      </section>

      <HowItWorks />
      <OpportunityCTA />
      <OpportunityDetailsDialog
        onClose={() => setSelectedOpportunity(null)}
        opportunity={selectedOpportunity}
      />
    </div>
  )
}

export default OpportunitiesPage
