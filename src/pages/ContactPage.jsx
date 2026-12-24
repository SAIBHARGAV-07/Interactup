import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  MessageCircle,
  RotateCcw,
} from 'lucide-react'
import EditorialPhoto from '../components/common/EditorialPhoto.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
import { visualStories } from '../data/photography.js'
import { officialLinks } from '../data/officialContent.js'
import './EngagementPages.css'

const enquiryTypes = [
  'General',
  'Student',
  'College',
  'Brand',
  'Collaboration',
]

const initialForm = {
  name: '',
  email: '',
  organization: '',
  type: '',
  message: '',
}

function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [summary, setSummary] = useState('')
  const [status, setStatus] = useState('')
  const [copyStatus, setCopyStatus] = useState('')

  usePageMetadata(
    'Contact | InteractUp',
    'Prepare a contact enquiry for InteractUp. No message is sent without a configured delivery endpoint.',
  )

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setStatus('')
    setSummary('')
    setCopyStatus('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Enter your name.'
    if (!form.email.trim()) nextErrors.email = 'Enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!form.type) nextErrors.type = 'Choose an enquiry type.'
    if (!form.message.trim()) nextErrors.message = 'Add a short message.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('Please review the highlighted fields.')
      return
    }

    const enquirySummary = [
      'INTERACTUP ENQUIRY',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Organization: ${form.organization.trim() || 'Not provided'}`,
      `Enquiry type: ${form.type}`,
      '',
      'Message:',
      form.message.trim(),
    ].join('\n')

    setSummary(enquirySummary)
    setStatus(
      'Your enquiry has not been sent. No message-delivery endpoint is configured yet. Copy the summary below and send it using your own email app.',
    )
  }

  async function copySummary() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable in this browser.')
      }
      await navigator.clipboard.writeText(summary)
      setCopyStatus('Enquiry summary copied.')
    } catch {
      setCopyStatus(
        'Automatic copying is unavailable. Select the summary text below and copy it manually.',
      )
    }
  }

  function fieldError(name) {
    return errors[name] ? `${name}-error` : undefined
  }

  function resetForm() {
    setForm(initialForm)
    setErrors({})
    setSummary('')
    setStatus('Form cleared. Nothing was sent.')
    setCopyStatus('')
  }

  return (
    <div className="engagement-page contact-page">
      <section aria-labelledby="contact-title" className="eng-hero contact-hero">
        <div className="container contact-hero-grid">
          <Reveal className="eng-hero-copy">
            <p className="eng-eyebrow"><span /> CONTACT INTERACTUP</p>
            <h1 id="contact-title">Let’s start a conversation.</h1>
            <p className="eng-hero-lede">
              Use one of the verified public InteractUp channels below, or
              prepare an enquiry summary to copy and send yourself.
            </p>
            <div className="contact-hero-note">
              <MessageCircle aria-hidden="true" size={19} />
              <p>This form does not send messages or notify InteractUp.</p>
            </div>
          </Reveal>
          <Reveal className="contact-hero-art">
            <EditorialPhoto
              className="contact-hero-photo"
              image={visualStories.contact}
              priority
            />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="contact-form-title" className="contact-form-section">
        <div className="container contact-form-layout">
          <Reveal className="contact-form-intro">
            <p className="eng-section-index">01 / YOUR ENQUIRY</p>
            <h2 id="contact-form-title">What would you like to talk about?</h2>
            <p>
              Complete the form to prepare a copyable summary in your browser.
              Nothing is sent to a server from this page.
            </p>
            <nav aria-label="Official InteractUp contact channels" className="official-contact-links">
              <a href={officialLinks.whatsappContact} rel="noreferrer" target="_blank">
                WhatsApp contact <ArrowUpRight aria-hidden="true" size={16} />
              </a>
              <a href={officialLinks.linkedin} rel="noreferrer" target="_blank">
                LinkedIn <ArrowUpRight aria-hidden="true" size={16} />
              </a>
              <a href={officialLinks.instagram} rel="noreferrer" target="_blank">
                Instagram <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </nav>
            <div className="contact-delivery-note">
              <CheckCircle2 aria-hidden="true" size={19} />
              <p>
                Official public channels are linked above. The enquiry form is
                not connected to any of them and does not send automatically.
              </p>
            </div>
          </Reveal>

          <div className="contact-form-column">
            <form className="contact-form" noValidate onSubmit={handleSubmit}>
              <div className="contact-fields-grid">
                <label>
                  Your name <span aria-hidden="true">*</span>
                  <input
                    aria-describedby={fieldError('name')}
                    aria-invalid={Boolean(errors.name)}
                    autoComplete="name"
                    name="name"
                    onChange={updateField}
                    required
                    value={form.name}
                  />
                  {errors.name && <span className="contact-field-error" id="name-error">{errors.name}</span>}
                </label>
                <label>
                  Email address <span aria-hidden="true">*</span>
                  <input
                    aria-describedby={fieldError('email')}
                    aria-invalid={Boolean(errors.email)}
                    autoComplete="email"
                    name="email"
                    onChange={updateField}
                    required
                    type="email"
                    value={form.email}
                  />
                  {errors.email && <span className="contact-field-error" id="email-error">{errors.email}</span>}
                </label>
                <label>
                  Organization <span className="contact-optional">(optional)</span>
                  <input
                    autoComplete="organization"
                    name="organization"
                    onChange={updateField}
                    value={form.organization}
                  />
                </label>
                <label>
                  Enquiry type <span aria-hidden="true">*</span>
                  <select
                    aria-describedby={fieldError('type')}
                    aria-invalid={Boolean(errors.type)}
                    name="type"
                    onChange={updateField}
                    required
                    value={form.type}
                  >
                    <option disabled value="">Select a category</option>
                    {enquiryTypes.map((type) => <option key={type}>{type}</option>)}
                  </select>
                  {errors.type && <span className="contact-field-error" id="type-error">{errors.type}</span>}
                </label>
                <label className="contact-message-field">
                  Your message <span aria-hidden="true">*</span>
                  <textarea
                    aria-describedby={fieldError('message')}
                    aria-invalid={Boolean(errors.message)}
                    name="message"
                    onChange={updateField}
                    required
                    rows="5"
                    value={form.message}
                  />
                  {errors.message && <span className="contact-field-error" id="message-error">{errors.message}</span>}
                </label>
              </div>
              {status && <p aria-live="polite" className="contact-status">{status}</p>}
              <div className="contact-form-actions">
                <button className="button-link contact-submit" type="submit">
                  Prepare my enquiry <ArrowRight aria-hidden="true" size={17} />
                </button>
                <button
                  className="eng-reset-button"
                  onClick={resetForm}
                  type="button"
                >
                  <RotateCcw aria-hidden="true" size={16} />
                  Clear form
                </button>
              </div>
            </form>

            {summary && (
              <section aria-labelledby="contact-summary-title" className="contact-summary">
                <div>
                  <p className="eng-section-index">YOUR COPYABLE SUMMARY</p>
                  <h3 id="contact-summary-title">Keep this message to send later.</h3>
                </div>
                <textarea aria-label="Copyable enquiry summary" readOnly rows="9" value={summary} />
                <button className="eng-reset-button" onClick={copySummary} type="button">
                  <Copy aria-hidden="true" size={16} /> Copy summary
                </button>
                {copyStatus && <p aria-live="polite" className="contact-copy-status">{copyStatus}</p>}
              </section>
            )}
          </div>
        </div>
      </section>

    </div>
  )
}

export default ContactPage
