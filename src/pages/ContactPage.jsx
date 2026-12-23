import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
} from 'lucide-react'
import ButtonLink from '../components/common/ButtonLink.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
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

  return (
    <div className="engagement-page contact-page">
      <section aria-labelledby="contact-title" className="eng-hero contact-hero">
        <div className="container contact-hero-grid">
          <Reveal className="eng-hero-copy">
            <p className="eng-eyebrow"><span /> CONTACT INTERACTUP</p>
            <h1 id="contact-title">Let’s start a conversation.</h1>
            <p className="eng-hero-lede">
              Whether you are a student, institution, organization, or simply
              curious, share what you would like to explore.
            </p>
            <div className="contact-hero-note">
              <MessageCircle aria-hidden="true" size={19} />
              <p>Tell us what brings you here. We’ll make the next step clear.</p>
            </div>
          </Reveal>
          <div aria-hidden="true" className="contact-hero-art">
            <span className="contact-art-ring ring-one" />
            <span className="contact-art-ring ring-two" />
            <span className="contact-art-ring ring-three" />
            <span className="contact-art-center"><Mail size={28} /></span>
            <span className="contact-art-caption">IDEAS BEGIN WITH A HELLO</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-form-title" className="contact-form-section">
        <div className="container contact-form-layout">
          <Reveal className="contact-form-intro">
            <p className="eng-section-index">01 / YOUR ENQUIRY</p>
            <h2 id="contact-form-title">What would you like to talk about?</h2>
            <p>
              Complete the form with a few details. We’ll prepare a copyable
              summary for you. This page does not send messages to a server.
            </p>
            <div className="contact-delivery-note">
              <CheckCircle2 aria-hidden="true" size={19} />
              <p>
                No verified official email or delivery endpoint is configured
                in this project, so nothing will be sent automatically.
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
              <button className="button-link contact-submit" type="submit">
                Prepare my enquiry <ArrowRight aria-hidden="true" size={17} />
              </button>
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

      <section className="eng-closing-band">
        <div className="container eng-closing-content">
          <MessageCircle aria-hidden="true" size={28} />
          <div>
            <p className="eng-eyebrow">LOOKING FOR A PLACE TO BEGIN?</p>
            <h2>Explore the community and opportunities.</h2>
          </div>
          <ButtonLink to="/community">Visit the community</ButtonLink>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
