'use client'

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiSend,
} from 'react-icons/fi'
import type { ContactForm } from '@/types'
import { SERVICE_OPTIONS } from '@/data/service-options'
import ContactInformation from '@/components/contact/ContactInformation'

const API_ENDPOINT = '/api/contact' 

const MESSAGE_MAX = 4000
const MESSAGE_MIN = 10
const SUBJECT_MAX = 160
const SUBJECT_MIN = 3
const EMPTY_FORM: ContactForm = {
  name: '',
  email: '',
  company: '',
  subject: '',
  service: '',
  message: '',
  budget: '',
  timeline: '',
}
const FIELD_ORDER: (keyof ContactForm)[] = ['name', 'email', 'subject', 'service', 'message']

function validate(data: ContactForm): Partial<ContactForm> {
  const errors: Partial<ContactForm> = {}
  if (data.name.trim().length < 2) errors.name = 'Please enter your name (min 2 characters).'
  if (data.name.trim().length > 100) errors.name = 'Name must be 100 characters or fewer.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Please enter a valid email address.'
  if (data.email.trim().length > 254) errors.email = 'Email must be 254 characters or fewer.'
  if (data.subject.trim().length < SUBJECT_MIN) errors.subject = 'Please add a subject (min 3 characters).'
  if (data.subject.trim().length > SUBJECT_MAX) errors.subject = 'Subject must be 160 characters or fewer.'
  if (!SERVICE_OPTIONS.includes(data.service.trim())) errors.service = 'Please select a service.'
  if (data.company.trim().length > 120) errors.company = 'Company name must be 120 characters or fewer.'
  if (data.message.trim().length < MESSAGE_MIN) errors.message = `Message must be at least ${MESSAGE_MIN} characters.`
  if (data.message.length > MESSAGE_MAX) errors.message = `Message must be ${MESSAGE_MAX} characters or fewer.`
  if (data.budget.trim().length > 80) errors.budget = 'Budget must be 80 characters or fewer.'
  if (data.timeline.trim().length > 100) errors.timeline = 'Timeline must be 100 characters or fewer.'
  return errors
}

export default function ContactSection() {
  const [form, setForm] = useState<ContactForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<ContactForm>>({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [whatsAppDeliveryFailed, setWhatsAppDeliveryFailed] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const submissionInFlight = useRef(false)
  const successTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get('service')
    if (requestedService && SERVICE_OPTIONS.includes(requestedService)) {
      setForm((current) => ({ ...current, service: requestedService }))
    }
  }, [])

  useEffect(
    () => () => {
      clearTimeout(successTimer.current)
    },
    [],
  )

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name as keyof ContactForm]) setErrors((er) => ({ ...er, [name]: undefined }))
    if (submitError) setSubmitError('')
  }
  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = e.target.name as keyof ContactForm
    if (!form[name].trim()) return 
    const fieldError = validate(form)[name]
    setErrors((er) => ({ ...er, [name]: fieldError }))
  }

  const showSuccess = useCallback((notificationFailed = false) => {
    setSuccess(true)
    setWhatsAppDeliveryFailed(notificationFailed)
    setForm(EMPTY_FORM)
    setErrors({})
    clearTimeout(successTimer.current)
    successTimer.current = setTimeout(() => setSuccess(false), 6000)
  }, [])

  const handleSubmit = async (e:FormEvent)=>{
    e.preventDefault()
    if (submissionInFlight.current) return
    const errs = validate(form)
    if (Object.keys(errs).length){
      setErrors(errs)
      const first = FIELD_ORDER.find((k) => errs[k])
      if (first) document.getElementById(first)?.focus()
      return
    }
    submissionInFlight.current = true
    setSubmitting(true)
    setSubmitError('')
    setSuccess(false)

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)

    try {
      const res = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          subject: form.subject.trim(),
          service: form.service.trim(),
          message: form.message.trim(),
          budget: form.budget.trim(),
          timeline: form.timeline.trim(),
          website: honeypot,
        }),
        signal: controller.signal,
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      showSuccess(data.whatsappStatus === 'failed')
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setSubmitError('The request timed out. Please check your connection and try again.')
      } else {
        setSubmitError(err instanceof Error ? err.message : 'Failed to send message. Please try again.')
      }
    } finally {
      clearTimeout(timeout)
      submissionInFlight.current = false
      setSubmitting(false)
    }
  }

  const messageLength = form.message.length
  const fieldClass = (name: keyof ContactForm, extra = '') =>
    `c-input ${extra} ${errors[name] ? 'c-input-error' : ''}`.trim()

  return (
    <section id="contact" aria-labelledby="contact-heading" className="c-section">
      <div className="c-container">
        <div className="mb-10 grid gap-4 border-b border-[var(--border)] pb-7 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="section-kicker">Project inquiry</p>
            <h2 id="contact-heading" className="section-title">Tell me what you&apos;re building.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[var(--text2)] md:col-span-4 md:text-right">
            Share a little context and I&apos;ll follow up using the email address you provide.
          </p>
        </div>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-5 lg:gap-14">
          <div className="lg:col-span-2">
            <ContactInformation />
          </div>
          <div className="min-w-0 lg:col-span-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg2)] p-5 sm:p-8">
              <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[13px] font-medium text-[var(--text2)]">
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={fieldClass('name')}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                    />
                    {errors.name && (
                      <span id="err-name" role="alert" className="text-[12px] text-red-400">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[13px] font-medium text-[var(--text2)]">
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={fieldClass('email')}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && (
                      <span id="err-email" role="alert" className="text-[12px] text-red-400">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="company" className="text-[13px] font-medium text-[var(--text2)]">
                      Company / organization <span className="text-[var(--text3)]">(optional)</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      maxLength={120}
                      placeholder="Company or organization"
                      value={form.company}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={fieldClass('company')}
                      aria-invalid={!!errors.company}
                      aria-describedby={errors.company ? 'err-company' : undefined}
                    />
                    {errors.company && (
                      <span id="err-company" role="alert" className="text-[12px] text-red-400">
                        {errors.company}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="subject" className="text-[13px] font-medium text-[var(--text2)]">
                      Subject <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      autoComplete="off"
                      maxLength={SUBJECT_MAX}
                      placeholder="What would you like to discuss?"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={fieldClass('subject')}
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? 'err-subject' : undefined}
                    />
                    {errors.subject && (
                      <span id="err-subject" role="alert" className="text-[12px] text-red-400">
                        {errors.subject}
                      </span>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="service" className="text-[13px] font-medium text-[var(--text2)]">
                      Project type <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={fieldClass('service')}
                      aria-invalid={!!errors.service}
                      aria-describedby={errors.service ? 'err-service' : undefined}
                    >
                      <option value="">Select a service</option>
                      {SERVICE_OPTIONS.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                    {errors.service && (
                      <span id="err-service" role="alert" className="text-[12px] text-red-400">
                        {errors.service}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="budget" className="text-[13px] font-medium text-[var(--text2)]">
                      Project budget <span className="text-[var(--text3)]">(optional)</span>
                    </label>
                    <input
                      id="budget"
                      name="budget"
                      type="text"
                      maxLength={80}
                      placeholder="Your preferred range"
                      value={form.budget}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={fieldClass('budget')}
                      aria-invalid={!!errors.budget}
                      aria-describedby={errors.budget ? 'err-budget' : undefined}
                    />
                    {errors.budget && (
                      <span id="err-budget" role="alert" className="text-[12px] text-red-400">
                        {errors.budget}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="timeline" className="text-[13px] font-medium text-[var(--text2)]">
                      Expected timeline <span className="text-[var(--text3)]">(optional)</span>
                    </label>
                    <input
                      id="timeline"
                      name="timeline"
                      type="text"
                      maxLength={100}
                      placeholder="When would you like to start?"
                      value={form.timeline}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={fieldClass('timeline')}
                      aria-invalid={!!errors.timeline}
                      aria-describedby={errors.timeline ? 'err-timeline' : undefined}
                    />
                    {errors.timeline && (
                      <span id="err-timeline" role="alert" className="text-[12px] text-red-400">
                        {errors.timeline}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between">
                    <label htmlFor="message" className="text-[13px] font-medium text-[var(--text2)]">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <span
                      className={`font-mono text-[11px] tabular-nums transition-colors ${
                        messageLength > 0 && messageLength < MESSAGE_MAX ? 'text-[var(--text3)]' : 'text-[var(--text2)]'
                      }`}
                      aria-live="off"
                    >
                      {messageLength}/{MESSAGE_MAX}
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    maxLength={MESSAGE_MAX}
                    placeholder="Tell me about your project..."
                    required
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={fieldClass('message', 'resize-none')}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                  />
                  {errors.message && (
                    <span id="err-message" role="alert" className="text-[12px] text-red-400">
                      {errors.message}
                    </span>
                  )}
                </div>
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--accent2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Sending…" : "Send message"}
                  {!submitting && <FiSend aria-hidden="true" size={15} />}
                </button>
                <p className="text-center text-[12px] text-[var(--text3)]">
                  Your details are only used to reply to this message.
                </p>
                <div role="status" aria-live="polite">
                  {success && (
                    <div
                      className="flex items-center gap-3 rounded-xl p-4 text-sm font-medium"
                      style={{
                        background: 'rgba(52,211,153,0.1)',
                        border: '1px solid rgba(52,211,153,0.3)',
                        color: 'var(--green)',
                      }}
                    >
                      <FiCheckCircle size={18} aria-hidden="true" className="flex-shrink-0" />
                      {whatsAppDeliveryFailed
                        ? 'Your message was saved, but the WhatsApp notification could not be sent.'
                        : "Message sent! I'll get back to you as soon as I can."}
                    </div>
                  )}
                </div>
                <div role="alert" aria-live="assertive">
                  {submitError && (
                    <div
                      className="flex items-center gap-3 rounded-xl p-4 text-sm font-medium"
                      style={{
                        background: 'rgba(248,113,113,0.1)',
                        border: '1px solid rgba(248,113,113,0.3)',
                        color: '#f87171',
                      }}
                    >
                      <FiAlertTriangle size={18} aria-hidden="true" className="flex-shrink-0" />
                      {submitError}
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}