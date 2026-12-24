import { useState } from 'react'
import { Archive, MessageCircle } from 'lucide-react'
import usePageMetadata from '../hooks/usePageMetadata.js'
import { visualStories } from '../data/photography.js'

const archiveItems = [
  { category: 'Speaking', image: visualStories.speakup, title: 'Speaking practice' },
  { category: 'Debate', image: visualStories.communityIdeas, title: 'Ideas in conversation' },
  { category: 'Workshops', image: visualStories.homeWorkshop, title: 'Collaborative learning' },
  { category: 'Meetups', image: visualStories.communityConnection, title: 'Community connection' },
  { category: 'Workshops', image: visualStories.communityCollaboration, title: 'Building together' },
  { category: 'Meetups', image: visualStories.community, title: 'Room for new perspectives' },
]

const categories = ['All', 'Speaking', 'Debate', 'Workshops', 'Meetups']

function CommunityArchivePage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const visibleItems = activeCategory === 'All'
    ? archiveItems
    : archiveItems.filter((item) => item.category === activeCategory)

  usePageMetadata(
    'Community Live Archive Preview | InteractUp',
    'A filterable visual preview of possible community archive categories. Images are illustrative and are not verified event records.',
  )

  return (
    <div className="feature-page archive-page">
      <section className="feature-hero archive-hero">
        <div className="container feature-hero-layout">
          <div className="feature-hero-copy">
            <p className="feature-eyebrow"><Archive aria-hidden="true" size={15} /> COMMUNITY LIVE ARCHIVE</p>
            <h1>Moments of practice, exchange, and community.</h1>
            <p>
              Explore a visual preview of the filters a community archive could
              offer. This project has no connection to verified InteractUp event
              records or a live media library.
            </p>
          </div>
          <div className="feature-hero-aside">
            <span>VISUAL INDEX / 01—06</span>
            <p>Every image on this page is illustrative photography, not a confirmed InteractUp event.</p>
          </div>
        </div>
      </section>

      <section aria-label="Community archive preview" className="archive-content">
        <div className="container">
          <div className="archive-toolbar">
            <div>
              <p className="feature-kicker">A FRONTEND CONCEPT</p>
              <h2>Browse by experience.</h2>
            </div>
            <div aria-label="Filter archive preview" className="archive-filters" role="group">
              {categories.map((category) => (
                <button
                  aria-pressed={activeCategory === category}
                  className={activeCategory === category ? 'is-selected' : ''}
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <p aria-live="polite" className="archive-result-count">
            Showing {visibleItems.length} illustrative {visibleItems.length === 1 ? 'scene' : 'scenes'}
            {activeCategory !== 'All' ? ` · ${activeCategory}` : ''}
          </p>
          <div className="archive-grid">
            {visibleItems.map((item, index) => (
              <article className="archive-card" key={`${item.title}-${item.category}`}>
                <div className="archive-card-image">
                  <img alt={item.image.alt} loading="lazy" src={item.image.src} />
                  <span>{String(index + 1).padStart(2, '0')} / {item.category.toUpperCase()}</span>
                </div>
                <div className="archive-card-copy">
                  <h3>{item.title}</h3>
                  <p>Illustrative scene · Not a verified event photograph</p>
                </div>
              </article>
            ))}
          </div>
          <div className="archive-note">
            <MessageCircle aria-hidden="true" size={20} />
            <p>
              A live archive would require approved media, event metadata, and
              an official publishing workflow. None are connected here.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CommunityArchivePage
