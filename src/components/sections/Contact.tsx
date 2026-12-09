import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { GitHubIcon, Icon, LinkedInIcon } from '@/components/ui/Icon'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'

/**
 * Submission: if VITE_CONTACT_ENDPOINT is set (e.g. a Formspree form URL), the form POSTs JSON there.
 * Otherwise it falls back to opening the visitor's email client with the message pre-filled,
 * so the form is never a dead end.
 */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

type Fields = { name: string; email: string; company: string; message: string; website: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'submitting' | 'success' | 'mailto' | 'error'

const EMPTY: Fields = { name: '', email: '', company: '', message: '', website: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  else if (f.name.length > 80) e.name = 'Name is too long.'
  if (!f.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(f.email.trim())) e.email = 'That email address doesn’t look right.'
  if (f.message.trim().length < 20) e.message = 'Please write at least 20 characters so I can help properly.'
  else if (f.message.length > 4000) e.message = 'Message is too long (4,000 characters max).'
  return e
}

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium text-fg/90">
        {label}
        {optional && <span className="text-xs font-normal text-subtle">Optional</span>}
      </label>
      <div className="mt-2">{children}</div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 pt-2 text-[13px] text-danger"
          >
            <Icon name="alert" size={13} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (invalid?: boolean) =>
  cn(
    'w-full rounded-xl border bg-white/[0.025] px-4 py-3 text-[15px] text-fg placeholder:text-subtle transition-[border-color,background-color,box-shadow] duration-200 focus:bg-white/[0.04] focus:outline-none',
    invalid ? 'border-danger/60 focus:shadow-[0_0_0_4px_rgba(241,109,109,0.15)]' : 'border-line-strong focus:border-accent/70 focus:shadow-[0_0_0_4px_rgba(112,144,255,0.15)]',
  )

export function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const onChange = (k: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...fields, [k]: e.target.value }
    setFields(next)
    if (touched[k]) setErrors(validate(next))
  }
  const onBlur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(fields))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    setTouched({ name: true, email: true, message: true })
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus()
      return
    }
    if (fields.website) {
      // Honeypot filled → silently succeed for bots.
      setStatus('success')
      return
    }

    const subject = `Portfolio enquiry from ${fields.name.trim()}${fields.company ? ` (${fields.company.trim()})` : ''}`

    if (!ENDPOINT) {
      const body = `${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}${fields.company ? `\n${fields.company.trim()}` : ''}`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('mailto')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          company: fields.company.trim(),
          message: fields.message.trim(),
          _subject: subject,
        }),
      })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      setStatus('success')
      setFields(EMPTY)
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  const channels = [
    { icon: <LinkedInIcon size={18} />, label: 'LinkedIn', value: 'Connect with me', href: profile.socials.linkedin },
    { icon: <GitHubIcon size={18} />, label: 'GitHub', value: 'github.com/zebibu', href: profile.socials.github },
    { icon: <Icon name="phone" size={18} />, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-[-30%] left-1/2 h-[700px] w-[1200px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(112,144,255,0.14),transparent)]" />
      </div>
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              id="contact-title"
              index="05"
              eyebrow="Contact"
              title="Have a project or opportunity in mind?"
              description="I'm always interested in connecting with teams building meaningful digital products and solving real-world problems."
            />
            <Reveal delay={0.15}>
              <p className="mt-6 text-muted">
                I'm looking for <span className="text-fg">Full-Stack, Frontend, React and Software Engineer</span> roles, and I'm happy to talk about freelance collaborations too.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 card overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <p className="text-xs text-subtle">Email</p>
                    <a href={`mailto:${profile.email}`} className="mt-1 block truncate text-lg font-medium tracking-[-0.01em] transition hover:text-accent">
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm text-muted transition hover:border-white/25 hover:text-fg"
                    aria-live="polite"
                  >
                    <Icon name={copied ? 'check' : 'copy'} size={15} className={copied ? 'text-success' : ''} />
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <ul className="grid border-t border-line sm:grid-cols-3">
                  {channels.map((c) => (
                    <li key={c.label} className="border-line [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-t-0">
                      <a
                        href={c.href}
                        {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group flex h-full flex-col gap-3 p-5 transition-colors hover:bg-white/[0.03]"
                      >
                        <span className="flex items-center justify-between text-muted">
                          {c.icon}
                          <Icon name="arrowUpRight" size={15} className="opacity-0 transition group-hover:opacity-100" />
                        </span>
                        <span>
                          <span className="block text-xs text-subtle">{c.label}</span>
                          <span className="mt-0.5 block text-sm text-fg">{c.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-6">
                <MagneticButton href={profile.cvUrl} download variant="ghost">
                  <Icon name="download" size={16} /> Download CV
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="card relative p-6 sm:p-9">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'success' || status === 'mailto' ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[460px] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <span className="grid size-16 place-items-center rounded-full bg-success/15 text-success">
                      <Icon name="check" size={28} />
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">
                      {status === 'success' ? 'Message sent. Thank you!' : 'Your email app should now be open'}
                    </h3>
                    <p className="mt-3 max-w-sm text-muted">
                      {status === 'success'
                        ? 'I usually reply within two working days.'
                        : <>Your message is pre-filled, so just press send. If nothing opened, email me directly at <a className="text-fg underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
                    </p>
                    <button type="button" onClick={() => setStatus('idle')} className="mt-8 text-sm text-muted underline underline-offset-4 hover:text-fg">
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    aria-describedby="contact-form-note"
                    className="flex flex-col gap-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="contact-name" label="Name" error={touched.name ? errors.name : undefined}>
                        <input
                          id="contact-name"
                          name="name"
                          autoComplete="name"
                          value={fields.name}
                          onChange={onChange('name')}
                          onBlur={onBlur('name')}
                          aria-invalid={!!(touched.name && errors.name)}
                          aria-describedby={touched.name && errors.name ? 'contact-name-error' : undefined}
                          placeholder="Your name"
                          className={inputCls(!!(touched.name && errors.name))}
                        />
                      </Field>
                      <Field id="contact-email" label="Email" error={touched.email ? errors.email : undefined}>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          value={fields.email}
                          onChange={onChange('email')}
                          onBlur={onBlur('email')}
                          aria-invalid={!!(touched.email && errors.email)}
                          aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
                          placeholder="you@company.com"
                          className={inputCls(!!(touched.email && errors.email))}
                        />
                      </Field>
                    </div>
                    <Field id="contact-company" label="Company or team" optional>
                      <input
                        id="contact-company"
                        name="company"
                        autoComplete="organization"
                        value={fields.company}
                        onChange={onChange('company')}
                        placeholder="Where you work"
                        className={inputCls()}
                      />
                    </Field>
                    <Field id="contact-message" label="Message" error={touched.message ? errors.message : undefined}>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={6}
                        value={fields.message}
                        onChange={onChange('message')}
                        onBlur={onBlur('message')}
                        aria-invalid={!!(touched.message && errors.message)}
                        aria-describedby={touched.message && errors.message ? 'contact-message-error' : undefined}
                        placeholder="Tell me about the role, project or idea…"
                        className={cn(inputCls(!!(touched.message && errors.message)), 'resize-y')}
                      />
                    </Field>
                    {/* Honeypot — hidden from people, tempting for bots */}
                    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                      <label htmlFor="contact-website">Website</label>
                      <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={onChange('website')} />
                    </div>

                    {status === 'error' && (
                      <p role="alert" className="flex items-start gap-2 rounded-xl border border-danger/30 bg-danger/[0.07] p-3.5 text-sm text-[#f7a3a3]">
                        <Icon name="alert" size={16} className="mt-0.5 shrink-0" />
                        <span>
                          Something went wrong sending your message. Please try again, or email me directly at{' '}
                          <a href={`mailto:${profile.email}`} className="underline underline-offset-4">{profile.email}</a>.
                        </span>
                      </p>
                    )}

                    <div className="mt-1 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                      <p id="contact-form-note" className="text-xs text-subtle">
                        {ENDPOINT ? 'Your details are only used to reply to you.' : 'Sending opens your email app with the message pre-filled.'}
                      </p>
                      <MagneticButton type="submit" variant="secondary" size="lg" disabled={status === 'submitting'}>
                        {status === 'submitting' ? (
                          <>
                            <span className="size-4 animate-spin rounded-full border-2 border-bg/30 border-t-bg" aria-hidden="true" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send message <Icon name="arrowRight" size={16} />
                          </>
                        )}
                      </MagneticButton>
                    </div>
                    <p className="sr-only" aria-live="polite">{status === 'submitting' ? 'Sending your message' : ''}</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
