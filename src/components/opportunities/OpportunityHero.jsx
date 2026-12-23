import { ArrowDown, Search, X } from 'lucide-react'
import Reveal from '../common/Reveal.jsx'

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
            EXPLORE / OPPORTUNITIES
          </p>
          <h1 id="opportunities-title">
            Your next opportunity <span>starts here.</span>
          </h1>
          <p className="opportunity-hero-description">
            Discover experiences that can help you learn, lead, innovate, and
            connect. Start with an idea, interest, or direction you want to
            explore.
          </p>
          <form
            aria-label="Search illustrative opportunities"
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
            Browse experiences <ArrowDown aria-hidden="true" size={16} />
          </a>
        </Reveal>

        <Reveal className="opportunity-hero-art-wrap" delay={0.12}>
          <div
            aria-label="A visual pathway connecting learning, leadership, ideas, and people"
            className="opportunity-hero-art"
            role="img"
          >
            <div aria-hidden="true" className="opportunity-art-ring ring-one" />
            <div aria-hidden="true" className="opportunity-art-ring ring-two" />
            <svg
              aria-hidden="true"
              className="opportunity-art-lines"
              fill="none"
              viewBox="0 0 500 430"
            >
              <path d="M250 215 105 85M250 215 395 85M250 215 105 345M250 215 395 345" />
            </svg>
            <div className="opportunity-art-center">
              <span className="art-center-mark">
                <Search aria-hidden="true" size={21} />
              </span>
              <strong>Find your next</strong>
              <small>one step at a time</small>
            </div>
            <span className="art-prompt prompt-learn">LEARN</span>
            <span className="art-prompt prompt-lead">LEAD</span>
            <span className="art-prompt prompt-ideas">IDEATE</span>
            <span className="art-prompt prompt-connect">CONNECT</span>
            <span aria-hidden="true" className="art-spark spark-one" />
            <span aria-hidden="true" className="art-spark spark-two" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default OpportunityHero
