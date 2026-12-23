import { ListFilter, RotateCcw } from 'lucide-react'

function OpportunityFilters({
  activeCategory,
  activeType,
  filteredCount,
  onClearFilters,
  onTypeChange,
  types,
  totalCount,
  hasFilters,
}) {
  return (
    <div className="opportunity-filter-bar">
      <p aria-live="polite" className="opportunity-result-count">
        <strong>{filteredCount}</strong> of {totalCount} illustrative demos
        {activeCategory ? <span> in {activeCategory}</span> : null}
      </p>
      <div className="opportunity-filter-actions">
        <label className="type-filter">
          <ListFilter aria-hidden="true" size={17} />
          <span className="visually-hidden">Filter by opportunity type</span>
          <select
            aria-label="Filter by opportunity type"
            onChange={(event) => onTypeChange(event.target.value)}
            value={activeType}
          >
            <option value="">All types</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        {hasFilters && (
          <button
            className="clear-filters-button"
            onClick={onClearFilters}
            type="button"
          >
            <RotateCcw aria-hidden="true" size={15} />
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}

export default OpportunityFilters
