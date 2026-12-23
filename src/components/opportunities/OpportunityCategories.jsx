import Reveal from '../common/Reveal.jsx'

function OpportunityCategories({
  activeCategory,
  categories,
  onCategoryChange,
}) {
  return (
    <section
      aria-labelledby="opportunity-categories-title"
      className="opportunity-categories"
    >
      <div className="container">
        <Reveal>
          <p className="opportunity-section-index">01 / START WITH AN INTEREST</p>
          <h2 id="opportunity-categories-title">Explore by category</h2>
        </Reveal>
        <div
          aria-label="Opportunity categories"
          className="category-controls"
          role="group"
        >
          <button
            aria-pressed={activeCategory === ''}
            className={`category-control${activeCategory === '' ? ' is-selected' : ''}`}
            onClick={() => onCategoryChange('')}
            type="button"
          >
            <span className="category-control-dot" />
            All categories
          </button>
          {categories.map(({ icon: Icon, label }) => (
            <button
              aria-pressed={activeCategory === label}
              className={`category-control${activeCategory === label ? ' is-selected' : ''}`}
              key={label}
              onClick={() => onCategoryChange(label)}
              type="button"
            >
              <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OpportunityCategories
