import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import Page from '../components/Page.jsx';
import Reveal from '../components/Reveal.jsx';
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
} from '../components/BrandIcons.jsx';
import { profile } from '../data/portfolio.js';
import usePageMeta from '../hooks/usePageMeta.js';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const [EMAIL_USER, EMAIL_DOMAIN] = profile.email.split('@');

const socials = [
  { label: 'GitHub', handle: '@mohammadsanvi', href: profile.socials.github, Icon: GithubIcon },
  { label: 'LinkedIn', handle: 'in/mohammadsanvi0', href: profile.socials.linkedin, Icon: LinkedinIcon },
  { label: 'Facebook', handle: 'mohammadsanvi0', href: profile.socials.facebook, Icon: FacebookIcon },
];

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please tell me your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Your name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "That email address doesn't look right.";
  }

  if (!values.message.trim()) {
    errors.message = 'Please add a short message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Tell me a little more — at least 10 characters.';
  }

  return errors;
}

export default function Contact() {
  usePageMeta(
    'Contact | Mohammad Sanvi',
    'Get in touch with Mohammad Sanvi by email, phone or WhatsApp — or send a message about your project, role or idea.',
  );

  const reduceMotion = useReducedMotion();
  const [values, setValues] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [sent, setSent] = useState(false);
  const [copyState, setCopyState] = useState('idle');
  const copyTimer = useRef(null);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const validationErrors = validate(values);
  const fieldErrors = {
    name: attempted || touched.name ? validationErrors.name : undefined,
    email: attempted || touched.email ? validationErrors.email : undefined,
    message: attempted || touched.message ? validationErrors.message : undefined,
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (sent) setSent(false);
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setAttempted(true);

    const firstInvalid = ['name', 'email', 'message'].find(
      (field) => validationErrors[field],
    );
    if (firstInvalid) {
      setSent(false);
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim() || `Hello from ${name}`;
    const body = `Hi Sanvi,\n\n${values.message.trim()}\n\nBest regards,\n${name}\n${email}`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSent(true);
    window.location.href = mailto;
  };

  const showCopied = () => {
    setCopyState('copied');
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState('idle'), 2400);
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        showCopied();
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      const helper = document.createElement('textarea');
      helper.value = profile.email;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      let succeeded;
      try {
        succeeded = document.execCommand('copy');
      } catch {
        succeeded = false;
      }
      document.body.removeChild(helper);
      setCopyState(succeeded ? 'copied' : 'failed');
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopyState('idle'), 2800);
    }
  };

  const copyMessage =
    copyState === 'copied'
      ? 'Email address copied to clipboard.'
      : copyState === 'failed'
        ? `Could not copy automatically. The email is ${profile.email}.`
        : '';

  return (
    <Page>
      <section className="page-hero contact-hero" aria-labelledby="contact-title">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 id="contact-title" className="page-title">
              Tell me what you&apos;re <span className="text-accent">building.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.11}>
            <p className="page-lead">
              Have a project, a role or just an idea you want to bounce around? Send a
              message — I&apos;d love to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section contact-section" aria-label="Contact details and message form">
        <div className="wrap contact-grid">
          <div className="contact-info">
            <Reveal className="contact-card contact-card--email">
              <span className="contact-card-icon" aria-hidden="true">
                <Mail size={20} />
              </span>
              <div className="contact-card-body">
                <p className="contact-label">Email</p>
                <a className="contact-value" href={`mailto:${profile.email}`}>
                  {EMAIL_USER}@<wbr />
                  {EMAIL_DOMAIN}
                </a>
              </div>
              <button
                type="button"
                className={`copy-btn${copyState === 'copied' ? ' is-copied' : ''}`}
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email address"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copyState === 'copied' ? 'check' : 'copy'}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
                    transition={{ duration: reduceMotion ? 0 : 0.16 }}
                  >
                    {copyState === 'copied' ? (
                      <Check size={17} aria-hidden="true" />
                    ) : (
                      <Copy size={17} aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copyMessage}
              </span>
            </Reveal>

            <Reveal delay={0.06}>
              <a className="contact-card contact-card--link" href={profile.phoneHref}>
                <span className="contact-card-icon contact-card-icon--coral" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <span className="contact-card-body">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">{profile.phone}</span>
                </span>
                <span className="contact-card-go" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.12}>
              <a
                className="contact-card contact-card--link"
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-card-icon contact-card-icon--mint" aria-hidden="true">
                  <MessageCircle size={20} />
                </span>
                <span className="contact-card-body">
                  <span className="contact-label">WhatsApp</span>
                  <span className="contact-value">
                    Message me on WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </span>
                <span className="contact-card-go" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.18} className="contact-socials">
              <p className="contact-label">Find me online</p>
              <div className="social-grid">
                {socials.map(({ label, handle, href, Icon }) => (
                  <a
                    key={label}
                    className="social-card"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="social-card-top">
                      <span className="social-card-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <ArrowUpRight size={17} aria-hidden="true" className="social-card-arrow" />
                    </span>
                    <span className="social-card-label">
                      {label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <span className="social-card-handle">{handle}</span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="contact-form-wrap">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-head">
                <h2>Send a message</h2>
                <p>
                  Fill in the form and your email app will open with the message ready to
                  send.
                </p>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">
                    Name <span className="field-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    aria-invalid={fieldErrors.name ? 'true' : undefined}
                    aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                  />
                  {fieldErrors.name ? (
                    <p className="field-error" id="name-error">
                      {fieldErrors.name}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="email">
                    Email <span className="field-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    aria-invalid={fieldErrors.email ? 'true' : undefined}
                    aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                  />
                  {fieldErrors.email ? (
                    <p className="field-error" id="email-error">
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="field">
                <label htmlFor="subject">
                  Subject <span className="field-optional">(optional)</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  autoComplete="off"
                  placeholder="Project, role, collaboration…"
                  value={values.subject}
                  onChange={handleChange}
                  aria-describedby="subject-hint"
                />
                <p className="field-hint" id="subject-hint">
                  Leave it blank and I&apos;ll get &ldquo;Hello from {values.name.trim() || 'you'}&rdquo;.
                </p>
              </div>

              <div className="field">
                <label htmlFor="message">
                  Message <span className="field-required" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Tell me a little about what you have in mind…"
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  aria-invalid={fieldErrors.message ? 'true' : undefined}
                  aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                />
                {fieldErrors.message ? (
                  <p className="field-error" id="message-error">
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              <div className="form-submit-row">
                <button type="submit" className="btn btn-primary btn-lg">
                  Send message
                  <Send size={17} aria-hidden="true" />
                </button>
                <p className="form-note">
                  Prefer writing directly?{' '}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </p>
              </div>

              <div className="form-live" aria-live="polite">
                {sent ? (
                  <div className="form-status">
                    <span className="form-status-icon" aria-hidden="true">
                      <Check size={18} />
                    </span>
                    <div>
                      <strong>Almost there — check your email app.</strong>
                      <p>
                        Your message should be ready to send. If nothing opened, write to
                        me directly at{' '}
                        <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </Page>
  );
}
