import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AlertCircle, Check, CheckCircle2, Copy, ExternalLink, LoaderCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { revealOnce, useGsap } from '../lib/scroll';
import Heading3D from './Heading3D';
import Magnetic from './Magnetic';
import Modal from './Modal';
import Scene from './Scene';
import SceneFallback from './SceneFallback';
import TechIcon from './TechIcon';
import TiltCard from './TiltCard';

const loadContact = () => import('../three/scenes/contact');

const CHANNELS = [
  { id: 'email', label: 'Email', hint: PROFILE.contact.email, href: `mailto:${PROFILE.contact.email}` },
  { id: 'linkedin', label: 'LinkedIn', hint: 'mohammed-shafin-pk', href: PROFILE.contact.linkedin },
  { id: 'github', label: 'GitHub', hint: 'shafinpk2020-alt', href: PROFILE.contact.github },
  { id: 'whatsapp', label: 'WhatsApp', hint: PROFILE.contact.phone, href: PROFILE.contact.whatsapp },
];

const openChannel = (id) => {
  const { href } = CHANNELS.find((c) => c.id === id);
  if (href.startsWith('mailto:')) window.location.href = href;
  else window.open(href, '_blank', 'noopener,noreferrer');
};

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

// Offered as a fallback when a message can't be sent.
const GOOGLE_FORM_VIEW_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfE7omA9sRPOxPY7EuTUCj2MeCYlCoimTkiakMRP4eZaaSjbQ/viewform';

const SEND_FAILED = 'Your message could not be sent. Please try again, or use one of the options below.';

/** Sends the message to our own API. Throws unless the server confirms delivery was accepted. */
async function sendMessage(payload) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const reply = await res.json().catch(() => ({}));
    if (!res.ok || reply.success !== true) {
      throw Object.assign(new Error(reply.error || SEND_FAILED), { fromServer: true, field: reply.field });
    }
  } finally {
    window.clearTimeout(timer);
  }
}

const newSubmissionId = () => window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const FIELDS = [
  { key: 'fullName', label: 'Full name', type: 'text', placeholder: 'Your full name', autoComplete: 'name', maxLength: 120 },
  { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', autoComplete: 'email', maxLength: 160 },
  { key: 'subject', label: 'Subject', type: 'text', placeholder: 'Internship, collaboration or question', maxLength: 180 },
  { key: 'message', label: 'Message', placeholder: 'Write your message here', maxLength: 4000 },
];

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [confirmationPopup, setConfirmationPopup] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const sendingRef = useRef(false);
  const trapRef = useRef(null);
  const openedAt = useRef(Date.now());
  const submissionId = useRef(newSubmissionId());

  const ref = useRef(null);
  useGsap(ref, () => {
    revealOnce('.channel-card', { from: { y: 32 }, stagger: 0.07 });
    revealOnce('.contact-grid > *', { from: { y: 44 }, stagger: 0.12 });
  });

  const [active, setActive] = useState(null);
  const sceneProps = useMemo(() => ({ channels: CHANNELS, active, onOpen: openChannel }), [active]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      next.email = 'Enter a valid email address, like you@example.com.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Enter a short subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sendingRef.current) return;
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Some fields need attention before this can be sent.',
      });
      // Take the visitor straight to the first field that needs a fix.
      const firstInvalid = FIELDS.find(({ key }) => validationErrors[key]);
      document.getElementById(`contact-${firstInvalid.key}`)?.focus();
      return;
    }

    sendingRef.current = true;
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    const message = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    try {
      await sendMessage({
        ...message,
        website: trapRef.current?.value || '',
        elapsedMs: Date.now() - openedAt.current,
        // Unchanged retries reuse this, so a lost reply never means two emails.
        submissionId: submissionId.current,
      });
      submissionId.current = newSubmissionId();
      setConfirmationPopup(message);
      setStatus({ type: 'success', message: 'Your message has been sent. Thank you for reaching out!' });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      // The draft stays in the form, so nothing has to be typed again.
      if (error.field) setErrors({ [error.field]: error.message });
      setStatus({ type: 'server-error', message: error.fromServer ? error.message : SEND_FAILED });
    } finally {
      sendingRef.current = false;
      setSubmitting(false);
    }
  };

  const mailtoFallback = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${form.fullName}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section ref={ref} id="contact" className="section">
      <div className="container">
        <Heading3D lead="Open to internships, entry-level roles and technical conversations about full stack development and cybersecurity.">
          Let&apos;s build something secure
        </Heading3D>
      </div>

      <div className="stage always-dark stage-contact">
        <Scene
          className="stage-scene"
          load={loadContact}
          props={sceneProps}
          label="3D email, LinkedIn, GitHub and WhatsApp icons"
          fallback={<SceneFallback icons={['Email', 'LinkedIn', 'GitHub', 'WhatsApp']} />}
        />
        <div className="container channel-grid">
          {CHANNELS.map((c) => (
            <a
              key={c.id}
              href={c.href}
              target={c.id === 'email' ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="channel-card"
              onPointerEnter={() => setActive(c.id)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(c.id)}
              onBlur={() => setActive(null)}
            >
              <TechIcon name={c.label} size={22} />
              <strong>{c.label}</strong>
              <span className="break-anywhere">{c.hint}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="container contact-grid">
        <TiltCard maxTilt={4}>
          <div className="glass-card contact-panel contact-info">
            <h3>{PROFILE.contact.name}</h3>
            <p className="card-sub">{PROFILE.professionalTitle}</p>
            <p className="chapter-note">
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.availability}
            </p>
            <dl className="contact-rows">
              <div>
                <MapPin size={20} />
                <dt>Location</dt>
                <dd>{PROFILE.contact.location}</dd>
              </div>
              <div>
                <Mail size={20} />
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${PROFILE.contact.email}`} className="break-anywhere">
                    {PROFILE.contact.email}
                  </a>
                </dd>
                <button type="button" onClick={handleCopyEmail} className="icon-btn" aria-label={copiedEmail ? 'Email address copied' : 'Copy email address'}>
                  {copiedEmail ? <Check size={17} color="var(--accent-emerald)" /> : <Copy size={17} />}
                </button>
              </div>
              <div>
                <Phone size={20} />
                <dt>Phone</dt>
                <dd>
                  <a href={PROFILE.contact.phoneHref}>{PROFILE.contact.phone}</a>
                </dd>
              </div>
            </dl>
            <div className="contact-actions-grid">
              <a href={`mailto:${PROFILE.contact.email}`} className="btn btn-primary">
                <Mail size={17} />
                Email me
              </a>
              <a href={PROFILE.contact.phoneHref} className="btn btn-outline">
                <Phone size={17} />
                Call me
              </a>
              <a href={PROFILE.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline whatsapp-wide">
                <TechIcon name="WhatsApp" size={18} />
                Message me on WhatsApp
              </a>
            </div>
          </div>
        </TiltCard>

        <form onSubmit={handleSubmit} noValidate aria-busy={submitting} className="glass-card contact-panel contact-form">
          <h3>Send a message</h3>
          {FIELDS.map(({ key, label, type, placeholder, autoComplete, maxLength }) => {
            const Input = type ? 'input' : 'textarea';
            return (
              <div key={key} className="field">
                <label htmlFor={`contact-${key}`}>{label}</label>
                <Input
                  id={`contact-${key}`}
                  name={key}
                  type={type}
                  rows={type ? undefined : 5}
                  autoComplete={autoComplete}
                  maxLength={maxLength}
                  value={form[key]}
                  onChange={handleChange(key)}
                  placeholder={placeholder}
                  className={`input-field ${errors[key] ? 'input-error' : ''}`}
                  aria-invalid={Boolean(errors[key])}
                  aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
                  required
                />
                {errors[key] && (
                  <p id={`contact-${key}-error`} className="field-error">
                    {errors[key]}
                  </p>
                )}
              </div>
            );
          })}

          {/* Hidden from people and screen readers. Only automated scripts fill it in. */}
          <div className="form-trap" aria-hidden="true">
            <label htmlFor="contact-website">Leave this empty</label>
            <input ref={trapRef} id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {status.type === 'success' && (
            <p role="status" className="form-note form-note-ok">
              <CheckCircle2 size={19} />
              {status.message}
            </p>
          )}
          {(status.type === 'error' || status.type === 'server-error') && (
            <div role="alert" className="form-note form-note-error">
              <AlertCircle size={19} />
              <div>
                {status.message}
                {status.type === 'server-error' && (
                  <div className="form-note-links">
                    <a href={GOOGLE_FORM_VIEW_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                      <ExternalLink size={15} />
                      Open Google Form
                    </a>
                    <a href={mailtoFallback} className="btn btn-outline btn-sm">
                      <Mail size={15} />
                      Send by email instead
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          <Magnetic className="magnetic-block" pull={0.1}>
            <button type="submit" disabled={submitting} className="btn btn-primary btn-send">
              {submitting ? <LoaderCircle size={17} className="spin" /> : <Send size={17} />}
              {submitting ? 'Sending…' : 'Send message'}
            </button>
          </Magnetic>
        </form>
      </div>

      <AnimatePresence>
        {confirmationPopup && (
          <Modal key="sent" labelledBy="contact-confirmation-title" onClose={() => setConfirmationPopup(null)} maxWidth="480px" closeLabel="Close confirmation" className="confirm-modal">
            <CheckCircle2 size={46} color="var(--accent-emerald)" />
            <h3 id="contact-confirmation-title">Message sent</h3>
            <p className="break-anywhere">
              Thank you, <strong>{confirmationPopup.fullName}</strong>. I&apos;ll reply to <strong>{confirmationPopup.email}</strong> soon.
            </p>
            <p className="break-anywhere">
              <strong>Subject:</strong> {confirmationPopup.subject}
            </p>
            <button type="button" className="btn btn-primary" onClick={() => setConfirmationPopup(null)}>
              Done
            </button>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
