import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { opportunityCategories } from '../../data/homeContent.js'
import Reveal from '../common/Reveal.jsx'

function OpportunityShowcase() {
  return (
    <section
      aria-labelledby="opportunities-title"
      className="opportunity-section"
      id="opportunities"
    >
      <div className="container">
        <div className="opportunity-heading">
          <Reveal>
            <p className="section-index">02 / OPEN UP YOUR OPTIONS</p>
            <h2 id="opportunities-title">
              A world of ways
              <br />
              to <span>find your next.</span>
            </h2>
          </Reveal>
          <Reveal className="opportunity-intro" delay={0.08}>
            <p>
              Every path looks different. Start with the kinds of experiences
              that spark your curiosity.
            </p>
            <Link className="inline-arrow-link" to="/opportunities">
              Explore opportunities
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </Reveal>
        </div>

        <div className="category-list">
          {opportunityCategories.map(({ description, icon: Icon, title }, index) => (
            <Reveal delay={index * 0.045} key={title}>
              <Link className="category-row" to="/opportunities">
                <span className="category-number">0{index + 1}</span>
                <span className="category-icon">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                </span>
                <span className="category-title">{title}</span>
                <span className="category-description">{description}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="category-arrow"
                  size={19}
                />
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="category-disclaimer">
          These are opportunity categories to explore, not a live list of
          currently open roles or programs.
        </p>
      </div>
    </section>
  )
}

export default OpportunityShowcase
