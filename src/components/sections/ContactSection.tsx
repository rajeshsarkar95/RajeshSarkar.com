'use client'

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import type { IconType } from 'react-icons'
import {
  FiAlertTriangle,
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMessageCircle,
  FiMapPin,
  FiSend,
} from 'react-icons/fi'
import type { ContactForm } from '@/types'
import { SERVICE_OPTIONS } from '@/data/service-options'
import { WHATSAPP_URL } from '@/lib/contact'

const API_ENDPOINT = '/api/contact' 

const MESSAGE_MAX = 4000
const MESSAGE_MIN = 10
const EMPTY_FORM: ContactForm = {
  name: '',
  email: '',
  company: '',
  service: '',
  message: '',
  budget: '',
  timeline: '',
}
const FIELD_ORDER: (keyof ContactForm)[] = ['name', 'email', 'service', 'message']

interface ContactLink {
  label: string
  value: string
  href: string | null
  icon: IconType
  bg: string
  color: string
  copyable?: boolean
}

const LINKS: ContactLink[] = [
  {
    label: 'Email',
    value: 'prorajeshsarakar@gmail.com',
    href: 'mailto:prorajeshsarakar@gmail.com',
    icon: FiMail,
    bg: 'rgba(108,99,255,0.14)',
    color: '#8b84ff',
    copyable: true,
  },
  {
    label: 'LinkedIn',
    value: 'Rajesh Sarkar',
    href: 'https://linkedin.com/in/rajesh-sarkar-9777b030',
    icon: FiLinkedin,
    bg: 'rgba(56,189,248,0.14)',
    color: '#38bdf8',
  },
  {
    label: 'GitHub',
    value: 'rajeshsarkar95',
    href: 'https://github.com/rajeshsarkar95',
    icon: FiGithub,
    bg: 'rgba(167,139,250,0.14)',
    color: '#a78bfa',
  },
  {
    label: 'WhatsApp',
    value: 'Chat with Rajesh',
    href: WHATSAPP_URL,
    icon: FiMessageCircle,
    bg: 'rgba(52,211,153,0.14)',
    color: '#34d399',
  },
  {
    label: 'Location',
    value: 'Mohali, Punjab, India',
    href: null,
    icon: FiMapPin,
    bg: 'rgba(52,211,153,0.14)',
    color: '#34d399',
  },
]

function validate(data: ContactForm): Partial<ContactForm> {
  const errors: Partial<ContactForm> = {}
  if (data.name.trim().length < 2) errors.name = 'Please enter your name (min 2 characters).'
  if (data.name.trim().length > 100) errors.name = 'Name must be 100 characters or fewer.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Please enter a valid email address.'
  if (data.email.trim().length > 254) errors.email = 'Email must be 254 characters or fewer.'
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
  const [copied, setCopied] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const successTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get('service')
    if (requestedService && SERVICE_OPTIONS.includes(requestedService)) {
      setForm((current) => ({ ...current, service: requestedService }))
    }
  }, [])

  useEffect(
    () => () => {
      clearTimeout(successTimer.current)
      clearTimeout(copyTimer.current)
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
    if (submitting) return
    const errs = validate(form)
    if (Object.keys(errs).length){
      setErrors(errs)
      const first = FIELD_ORDER.find((k) => errs[k])
      if (first) document.getElementById(first)?.focus()
      return
    }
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
      setSubmitting(false)
    }
  }

  const copyEmail = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
    }
  }

  const messageLength = form.message.length
  const fieldClass = (name: keyof ContactForm, extra = '') =>
    `c-input ${extra} ${errors[name] ? 'c-input-error' : ''}`.trim()

  return (
    <section id="contact" aria-labelledby="contact-heading" className="c-section relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[var(--accent)]/10 blur-[140px]"
      />

      <div className="c-container">
        <div className="reveal mb-10 grid gap-4 border-b border-[var(--border)] pb-7 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="section-kicker">Contact</p>
            <h2 id="contact-heading" className="section-title">Let&apos;s work together.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[var(--text2)] md:col-span-4 md:text-right">Have a project or opportunity in mind? I&apos;d love to hear about it.</p>
        </div>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-5 lg:gap-14">
          <div className="reveal lg:col-span-2">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border2)] bg-[var(--surface)]/50 px-4 py-2 text-sm text-[var(--text2)] backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--green)] opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--green)]" />
              </span>
              Open to new opportunities
            </div>

            <h3 className="font-syne mb-4 text-2xl font-black text-[var(--text)]">Get in Touch</h3>
            <p className="mb-8 text-[15px] leading-relaxed text-[var(--text2)]">
              Whether you have a job opportunity, a project idea, or just want to connect — my inbox is always open.
              I&apos;ll get back to you within 24 hours.
            </p>

            <ul className="flex flex-col gap-3">
              {LINKS.map((l) => {
                const Icon = l.icon
                const external = !!l.href && l.href.startsWith('http')

                const body = (
                  <>
                    <span
                      className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-[11px] transition-transform duration-300 group-hover:scale-110"
                      style={{ background: l.bg, color: l.color }}
                      aria-hidden="true"
                    >
                      <Icon size={18} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-mono text-[10px] uppercase tracking-[1px] text-[var(--text3)]">{l.label}</span>
                      <span className="truncate text-sm font-medium text-[var(--text)]">{l.value}</span>
                    </span>
                  </>
                )
                return (
                  <li key={l.label} className="group relative">
                    {l.href ? (
                      <a
                        href={l.href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className={`c-contact-link ${l.copyable ? 'pr-14' : 'pr-11'} transition-transform duration-300 hover:-translate-y-0.5`}
                        aria-label={`${l.label}: ${l.value}${external ? ' (opens in a new tab)' : ''}`}
                      >
                        {body}
                        {!l.copyable && (
                          <FiArrowUpRight
                            aria-hidden="true"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text3)] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                            size={16}
                          />
                        )}
                      </a>
                    ) : (
                      <div className="c-contact-link cursor-default">{body}</div>
                    )}

                    {l.copyable && (
                      <button
                        type="button"
                        onClick={() => copyEmail(l.value)}
                        aria-label={copied ? 'Email address copied' : 'Copy email address'}
                        className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg border border-[var(--border2)] bg-[var(--surface)]/70 text-[var(--text3)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {copied ? <FiCheck size={14} className="text-[var(--green)]" /> : <FiCopy size={14} />}
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="reveal reveal-d2 lg:col-span-3">
            <div className="relative rounded-3xl border border-[var(--border2)] bg-[var(--surface)]/60 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-[var(--accent)]/10 via-transparent to-[var(--accent2)]/10"
              />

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
                      placeholder="John Doe"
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
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="john@example.com"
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
                      Company <span className="text-[var(--text3)]">(optional)</span>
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
                    <label htmlFor="service" className="text-[13px] font-medium text-[var(--text2)]">
                      Required service <span aria-hidden="true">*</span>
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
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="budget" className="text-[13px] font-medium text-[var(--text2)]">
                      Estimated budget <span className="text-[var(--text3)]">(optional)</span>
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
                  className="c-btn-primary group relative w-full justify-center overflow-hidden py-4 disabled:cursor-not-allowed disabled:opacity-60 disabled:transform-none"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {submitting ? (
                      <>
                        <span
                          className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                          aria-hidden="true"
                        />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <FiSend
                          aria-hidden="true"
                          size={15}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </>
                    )}
                  </span>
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
                        : 'Message sent! I&apos;ll get back to you within 24 hours.'}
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