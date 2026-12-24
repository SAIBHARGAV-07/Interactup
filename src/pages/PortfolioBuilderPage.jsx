import { useState } from 'react'
import { ArrowRight, Copy, Network, RotateCcw } from 'lucide-react'
import usePageMetadata from '../hooks/usePageMetadata.js'

function PortfolioBuilderPage() {
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [interests, setInterests] = useState('')
  const [experience, setExperience] = useState('')
  const [copyMessage, setCopyMessage] = useState('')
  const portfolioDraft = [
    name.trim(),
    role.trim() ? `I am a ${role.trim()}.` : '',
    interests.trim() ? `I am interested in ${interests.trim()}.` : '',
    experience.trim() ? `I have been exploring ${experience.trim()}.` : '',
  ].filter(Boolean).join('\n\n')

  usePageMetadata(
    'LinkedIn Portfolio Builder | InteractUp',
    'Create and copy a personal LinkedIn introduction draft locally. This tool does not publish to LinkedIn or send user information.',
  )

  async function copyDraft() {
    if (!portfolioDraft) {
      setCopyMessage('Add at least one detail before copying your draft.')
      return
    }

    if (!navigator.clipboard?.writeText) {
      setCopyMessage('Clipboard access is unavailable. Select and copy the draft manually.')
      return
    }

    try {
      await navigator.clipboard.writeText(portfolioDraft)
      setCopyMessage('Draft copied on this device. Nothing was published.')
    } catch {
      setCopyMessage('Could not access the clipboard. Select and copy the draft manually.')
    }
  }

  function resetDraft() {
    setName('')
    setRole('')
    setInterests('')
    setExperience('')
    setCopyMessage('Draft cleared. Nothing was saved or published.')
  }

  return (
    <div className="feature-page portfolio-page">
      <section className="feature-hero portfolio-hero">
        <div className="container feature-hero-layout">
          <div className="feature-hero-copy">
            <p className="feature-eyebrow"><Network aria-hidden="true" size={16} /> PERSONAL BRANDING / LOCAL TOOL</p>
            <h1>Find the words for your next introduction.</h1>
            <p>
              The official ecosystem includes LinkedIn personal-branding
              support. This private browser-only draft tool helps shape a short
              introduction; it does not connect to LinkedIn or submit data.
            </p>
          </div>
          <div className="portfolio-aside">
            <span>YOUR WORDS</span>
            <p>Write a starting point, then edit it until it sounds like you.</p>
          </div>
        </div>
      </section>

      <section className="portfolio-workspace">
        <div className="container portfolio-layout">
          <form className="portfolio-form">
            <div className="portfolio-form-heading">
              <p className="feature-kicker">01 / YOUR DETAILS</p>
              <h2>Start with what is true for you.</h2>
            </div>
            <label>
              Name
              <input autoComplete="name" onChange={(event) => setName(event.target.value)} placeholder="Your name" value={name} />
            </label>
            <label>
              Current role or area of study
              <input onChange={(event) => setRole(event.target.value)} placeholder="e.g. design student, product analyst" value={role} />
            </label>
            <label>
              Topics or fields that interest you
              <input onChange={(event) => setInterests(event.target.value)} placeholder="e.g. inclusive technology, public speaking" value={interests} />
            </label>
            <label>
              A project, skill, or experience you want to mention
              <textarea onChange={(event) => setExperience(event.target.value)} placeholder="Describe something you have worked on or are learning." rows="4" value={experience} />
            </label>
          </form>

          <section aria-labelledby="portfolio-preview-title" className="portfolio-preview">
            <p className="feature-kicker">02 / PRIVATE PREVIEW</p>
            <h2 id="portfolio-preview-title">Your introduction draft.</h2>
            {portfolioDraft ? (
              <p className="portfolio-draft">{portfolioDraft}</p>
            ) : (
              <p className="portfolio-empty">Your draft will appear here as you add details.</p>
            )}
            <div className="portfolio-preview-actions">
              <button className="feature-action" onClick={copyDraft} type="button">
                Copy draft <Copy aria-hidden="true" size={16} />
              </button>
              <button className="feature-secondary-action" onClick={resetDraft} type="button">
                <RotateCcw aria-hidden="true" size={16} />
                Clear draft
              </button>
            </div>
            <p aria-live="polite" className="portfolio-copy-status">{copyMessage}</p>
            <div className="portfolio-boundary">
              <ArrowRight aria-hidden="true" size={17} />
              <p>Nothing is saved to an account, shared with InteractUp, or published to LinkedIn.</p>
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}

export default PortfolioBuilderPage
