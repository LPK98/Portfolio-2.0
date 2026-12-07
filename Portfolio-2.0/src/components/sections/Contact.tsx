import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, FileDown, MailCheck } from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { profile } from '../../data/profile'
import { availableSocialLinks } from '../../data/socials'
import { WhatsappIcon } from '../ui/BrandIcons'
import { Reveal } from '../ui/Reveal'

type FieldName = 'name' | 'email' | 'subject' | 'message'
type FormValues = Record<FieldName, string>
type FormErrors = Partial<Record<FieldName, string>>

const EMPTY: FormValues = { name: '', email: '', subject: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const WHATSAPP_NUMBER = '94761664575'

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!values.email.trim()) errors.email = 'Enter your email address.'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.'
  if (!values.subject.trim()) errors.subject = 'Add a subject for your message.'
  if (values.message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  return errors
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY)
  const [errors, setErrors] = useState<FormErrors>({})
  const [sent, setSent] = useState(false)

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as FieldName
    setValues((v) => ({ ...v, [name]: e.target.value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
    setSent(false)
  }

  /**
   * No backend is wired up, so the form opens the visitor's email app with
   * everything pre-filled. Swap this for Formspree/EmailJS/your API later.
   */
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const found = validate(values)
    setErrors(found)

    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0]
      document.getElementById(`contact-${first}`)?.focus()
      return
    }

    const whatsappMessage = `
  Hello Lal! I contacted you through your portfolio.
  Name: ${values.name.trim()}
  Email: ${values.email.trim()}
  Subject: ${values.subject.trim()}
  Message:
  ${values.message.trim()}
    `
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappURL, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const fieldProps = (name: FieldName) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    className: 'field',
  })

  const errorText = (name: FieldName) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-pink-300">
        <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
        {errors[name]}
      </p>
    )

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative isolate py-20 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[30rem] w-[50rem] max-w-full -translate-x-1/2 rounded-full bg-neon/10 blur-[120px]"
      />
      <div className="shell">
        <div className="glass glow-border grid gap-12 overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-14">
          <Reveal>
            <p className="mb-4 flex items-center gap-3 text-sm font-semibold text-lilac">
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-lilac" />
              Contact me
            </p>
            <h2 id="contact-heading" className="text-[clamp(2.1rem,4.6vw,3.5rem)] font-extrabold tracking-tight [font-stretch:86%]">
              Let&rsquo;s build something together
            </h2>
            <p className="mt-5 max-w-md text-lg text-mist">
              Have a project in mind, a role to fill or just want to talk about design and code? Send me a message and I&rsquo;ll get back to you.
            </p>

            <ul className="mt-10 -ml-2 space-y-2">
              {availableSocialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white/[0.04]"
                      {...(link.id === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-lilac/25 bg-violet/10 text-lilac transition-colors duration-300 group-hover:border-lilac">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-mist">{link.label}</span>
                        <span className="block truncate font-semibold text-white">{link.display}</span>
                      </span>
                    </a>
                  </li>
                )
              })}
              <li>
                <a
                  href={profile.cv.url}
                  download={profile.cv.fileName}
                  className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white/[0.04]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-lilac/25 bg-violet/10 text-lilac transition-colors duration-300 group-hover:border-lilac">
                    <FileDown aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-mist">Curriculum vitae</span>
                    <span className="block truncate font-semibold text-white">Download my CV (PDF)</span>
                  </span>
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form noValidate onSubmit={onSubmit} aria-label="Contact form" className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-white/85">
                    Name
                  </label>
                  <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps('name')} />
                  {errorText('name')}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-white/85">
                    Email
                  </label>
                  <input type="email" autoComplete="email" placeholder="you@example.com" {...fieldProps('email')} />
                  {errorText('email')}
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-white/85">
                  Subject
                </label>
                <input type="text" placeholder="What would you like to talk about?" {...fieldProps('subject')} />
                {errorText('subject')}
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-white/85">
                  Message
                </label>
                <textarea rows={6} placeholder="Tell me a little about your project or idea" {...fieldProps('message')} className="field resize-y" />
                {errorText('message')}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button type="submit" className="btn btn-whatsapp w-full sm:w-auto">
                  <WhatsappIcon className="size-5" />
                  Send message
                </button>
                <p className="text-sm text-mist">Opens your WhatsApp with the message ready to send.</p>
              </div>

              <AnimatePresence>
                {sent && (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 rounded-xl border border-lilac/30 bg-violet/10 px-4 py-3 text-sm text-white/90"
                  >
                  <MailCheck
                    aria-hidden="true"
                    className="size-4 text-lilac"
                  />

                  WhatsApp is opening with your message. Press send there to deliver it.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
