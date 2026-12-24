import { ArrowDown, Search, X } from 'lucide-react'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import Reveal from '../common/Reveal.jsx'
import { visualStories } from '../../data/photography.js'

function OpportunityHero({ query, onQueryChange }) {
  function handleSubmit(event) {
    event.preventDefault()
    document.getElementById('opportunity-results')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })
  }

  return (
    <section
      aria-labelledby="opportunities-title"
      className="opportunity-hero"
    >
      <div aria-hidden="true" className="opportunity-hero-glow" />
      <div className="container opportunity-hero-layout">
        <Reveal className="opportunity-hero-copy">
          <p className="opportunity-eyebrow">
            <span aria-hidden="true" />
            EXPLORE / LIVE PROJECTS & PATHWAYS
          </p>
          <h1 id="opportunities-title">
            Explore the pathways <span>InteractUp describes.</span>
          </h1>
          <p className="opportunity-hero-description">
            Browse live-project tracks, competition formats, internships,
            freelancing, speaking, and startup pathways. This explorer
            summarizes official-site descriptions; current availability is
            unverified.
          </p>
          <form
            aria-label="Search InteractUp pathways"
            className="opportunity-search"
            onSubmit={handleSubmit}
            role="search"
          >
            <Search aria-hidden="true" className="search-icon" size={20} />
            <label className="visually-hidden" htmlFor="opportunity-search-input">
              Search by title, description, or category
            </label>
            <input
              autoComplete="off"
              id="opportunity-search-input"
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search by title, description, or category"
              type="search"
              value={query}
            />
            {query && (
              <button
                aria-label="Clear search"
                className="search-clear"
                onClick={() => onQueryChange('')}
                type="button"
              >
                <X aria-hidden="true" size={18} />
              </button>
            )}
          </form>
          <a className="opportunity-scroll-link" href="#opportunity-results">
            Browse pathways <ArrowDown aria-hidden="true" size={16} />
          </a>
        </Reveal>

        <Reveal className="opportunity-hero-art-wrap" delay={0.12}>
          <EditorialPhoto
            className="opportunity-hero-photo"
            image={visualStories.opportunities}
            priority
          />
        </Reveal>
      </div>
    </section>
  )
}

export default OpportunityHero
