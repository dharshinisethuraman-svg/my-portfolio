import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'motion/react'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons'
import { PROFILE } from '../data/portfolioData'
import { SectionHeader } from '../components/SectionHeader'
import { SectionTransition } from '../components/SectionTransition'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateForm(values) {
  const errors = {}
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.'
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.'
  }
  return errors
}

function getEmailJsConfig() {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()

  const isPlaceholder = (val) =>
    !val || val.startsWith('your_') || val === 'undefined'

  if (
    isPlaceholder(serviceId) ||
    isPlaceholder(templateId) ||
    isPlaceholder(publicKey)
  ) {
    return null
  }

  return { serviceId, templateId, publicKey }
}

/**
 * Section 07 - Contact section with direct channels and EmailJS-powered contact form.
 * Uses environment variables only and confirms delivery only after EmailJS succeeds.
 */
export function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [copiedEmail, setCopiedEmail] = useState(false)

  const isSubmitting = status.type === 'loading'

  const handleChange = (field) => (e) => {
    const value = e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status.type === 'success' || status.type === 'error') {
      setStatus({ type: 'idle', message: '' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return

    const validationErrors = validateForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({ type: 'idle', message: '' })
      return
    }

    const config = getEmailJsConfig()
    if (!config) {
      setStatus({
        type: 'error',
        message:
          'Email delivery is not configured yet. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file, or email dharshinisethuraman3@gmail.com directly.',
      })
      return
    }

    setStatus({ type: 'loading', message: 'Sending your message...' })

    try {
      const response = await emailjs.send(
        config.serviceId,
        config.templateId,
        {
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        { publicKey: config.publicKey }
      )

      if (response.status >= 200 && response.status < 300) {
        setForm(INITIAL_FORM)
        setErrors({})
        setStatus({
          type: 'success',
          message: `Message delivered to ${PROFILE.email}. Thank you for reaching out — I will reply soon.`,
        })
      } else {
        setStatus({
          type: 'error',
          message:
            'Email service returned an unexpected status. Please try again or email dharshinisethuraman3@gmail.com directly.',
        })
      }
    } catch (err) {
      const detail =
        typeof err?.text === 'string' && err.text.trim()
          ? ` (${err.text.trim()})`
          : ''
      setStatus({
        type: 'error',
        message: `Failed to send your message${detail}. Please try again or email dharshinisethuraman3@gmail.com directly.`,
      })
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      setCopiedEmail(false)
    }
  }

  return (
    <section
      id="contact"
      className="fullpage-section relative flex items-center bg-[#050807] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-1/3 h-[380px] w-[380px] rounded-full blur-[150px]"
        style={{ background: 'rgba(0, 229, 153, 0.08)' }}
      />

      <SectionTransition
        sectionKey="contact"
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let's build something together."
          subtitle="Open to software development internships, fresher roles, and technical collaborations."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="luxury-card rounded-3xl p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#00E599]">
                Direct Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 block break-all font-display text-lg font-semibold text-[#F5F7F5] transition-colors hover:text-[#00E599]"
              >
                {PROFILE.email}
              </a>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#00E599] px-4 py-2 text-xs font-semibold text-[#050807] transition-transform hover:-translate-y-0.5"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open Email App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-[#00E599]/25 bg-[#050807] px-4 py-2 text-xs font-medium text-[#A7BDB1] transition-colors hover:border-[#00E599] hover:text-[#00E599]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#00E599]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-card flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E599]/25 bg-[#050807] text-[#00E599]">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-[#F5F7F5]">
                      LinkedIn
                    </p>
                    <p className="text-xs text-[#89978F]">
                      /in/dharshini-sethuraman
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#00E599]">-&gt;</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-card flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E599]/25 bg-[#050807] text-[#00E599]">
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-[#F5F7F5]">
                      GitHub
                    </p>
                    <p className="text-xs text-[#89978F]">
                      /dharshinisethuraman-svg
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#00E599]">-&gt;</span>
              </a>
            </div>

            <div className="luxury-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex items-center gap-2.5 text-sm text-[#A7BDB1]">
                <MapPin className="h-4 w-4 text-[#00E599]" />
                <span>{PROFILE.location}</span>
              </div>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00E599] hover:underline"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </motion.div>

          {/* Right EmailJS Contact Form */}
          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="luxury-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#00E599]/12 pb-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F5F7F5]">
                  Send a Direct Message
                </h3>
                <p className="mt-0.5 text-xs text-[#89978F]">
                  Messages are delivered directly to {PROFILE.email}.
                </p>
              </div>
              <span className="rounded-full border border-[#00E599]/20 bg-[#050807] px-3 py-1 font-mono text-[11px] text-[#00E599]">
                EmailJS direct
              </span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#A7BDB1]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  disabled={isSubmitting}
                  placeholder="Ada Lovelace"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="mt-2 w-full rounded-xl border border-[#00E599]/20 bg-[#050807] px-4 py-3 text-sm text-[#F5F7F5] placeholder-[#89978F]/55 transition-colors focus:border-[#00E599] focus:outline-none disabled:opacity-60"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#A7BDB1]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  disabled={isSubmitting}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="mt-2 w-full rounded-xl border border-[#00E599]/20 bg-[#050807] px-4 py-3 text-sm text-[#F5F7F5] placeholder-[#89978F]/55 transition-colors focus:border-[#00E599] focus:outline-none disabled:opacity-60"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-[#A7BDB1]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={handleChange('subject')}
                disabled={isSubmitting}
                placeholder="Software Developer Role / Collaboration"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className="mt-2 w-full rounded-xl border border-[#00E599]/20 bg-[#050807] px-4 py-3 text-sm text-[#F5F7F5] placeholder-[#89978F]/55 transition-colors focus:border-[#00E599] focus:outline-none disabled:opacity-60"
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#A7BDB1]"
                >
                  Message
                </label>
                <span className="font-mono text-[11px] text-[#89978F]">
                  {form.message.trim().length} chars
                </span>
              </div>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={handleChange('message')}
                disabled={isSubmitting}
                placeholder="Tell me about the role, project, or question..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="mt-2 w-full resize-y rounded-xl border border-[#00E599]/20 bg-[#050807] px-4 py-3 text-sm text-[#F5F7F5] placeholder-[#89978F]/55 transition-colors focus:border-[#00E599] focus:outline-none disabled:opacity-60"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-[#00E599] px-6 py-3 text-sm font-semibold text-[#050807] shadow-[0_0_28px_rgba(0,229,153,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#19f0a8] disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>

            {status.type === 'success' && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-2xl border border-[#00E599]/40 bg-[#050807] p-4 text-xs leading-relaxed text-[#A7BDB1]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00E599]" />
                <p className="text-[#00E599]">{status.message}</p>
              </div>
            )}

            {status.type === 'error' && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-500/40 bg-[#050807] p-4 text-xs leading-relaxed text-rose-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <p>{status.message}</p>
              </div>
            )}
          </motion.form>
        </div>
      </SectionTransition>
    </section>
  )
}
