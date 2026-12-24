import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

function OpportunityDetailsDialog({ opportunity, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !opportunity) return undefined

    if (!dialog.open) dialog.showModal()
    closeButtonRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
    }
  }, [opportunity])

  function handleCancel(event) {
    event.preventDefault()
    onClose()
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      aria-labelledby="opportunity-dialog-title"
      className="opportunity-dialog"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      ref={dialogRef}
    >
      {opportunity && (
        <div className="opportunity-dialog-content">
          <div className="dialog-topline">
            <span className="opportunity-demo-status">
              {opportunity.status}
            </span>
            <button
              aria-label="Close opportunity details"
              className="dialog-close"
              onClick={onClose}
              ref={closeButtonRef}
              type="button"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>
          <p className="opportunity-dialog-type">
            {opportunity.category} <span aria-hidden="true">/</span>{' '}
            {opportunity.type}
          </p>
          <h2 id="opportunity-dialog-title">{opportunity.title}</h2>
          <p className="opportunity-dialog-description">
            {opportunity.fullDescription}
          </p>
          <div className="dialog-guidance">
            <h3>Who this may suit</h3>
            <p>{opportunity.audienceFit}</p>
          </div>
          <div className="dialog-guidance">
            <h3>Guidance</h3>
            <p>{opportunity.guidance}</p>
          </div>
          {opportunity.eligibilityVerified && opportunity.eligibility && (
            <div className="dialog-guidance">
              <h3>Verified eligibility</h3>
              <p>{opportunity.eligibility}</p>
            </div>
          )}
          {opportunity.applicationUrlVerified &&
          opportunity.applicationUrl ? (
            <a
              className="button-link dialog-application-link"
              href={opportunity.applicationUrl}
              rel="noreferrer"
              target="_blank"
            >
              Visit verified application destination
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          ) : (
            <p className="dialog-no-destination">
              No verified application or contact destination is attached to
              this pathway summary.
            </p>
          )}
        </div>
      )}
    </dialog>
  )
}

export default OpportunityDetailsDialog
