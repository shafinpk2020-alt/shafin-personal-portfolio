import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const GOOGLE_FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLSfE7omA9sRPOxPY7EuTUCj2MeCYlCoimTkiakMRP4eZaaSjbQ/formResponse';
const GOOGLE_FORM_VIEW_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfE7omA9sRPOxPY7EuTUCj2MeCYlCoimTkiakMRP4eZaaSjbQ/viewform';

const GOOGLE_FORM_FIELDS = {
  fullName: 'entry.1077408053',
  email: 'entry.1065962161',
  subject: 'entry.1143227313',
  message: 'entry.195995741',
};

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.78 14.02c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.32-1.65-.62-2.9-1.25-4.79-4.18-4.93-4.37-.15-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.66.5.24.58.82 2.01.89 2.16.07.15.12.32.02.51-.1.19-.15.32-.29.49-.14.17-.31.38-.44.51-.14.14-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.45.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.21.55.34.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

function GitHubBrandIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.96 10.96 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInBrandIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [confirmationPopup, setConfirmationPopup] = useState(null);

  useEffect(() => {
    if (!confirmationPopup) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setConfirmationPopup(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [confirmationPopup]);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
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
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const submittedSnapshot = {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
      };

      const payload = new URLSearchParams();
      payload.append(GOOGLE_FORM_FIELDS.fullName, submittedSnapshot.fullName);
      payload.append(GOOGLE_FORM_FIELDS.email, submittedSnapshot.email);
      payload.append(GOOGLE_FORM_FIELDS.subject, submittedSnapshot.subject);
      payload.append(GOOGLE_FORM_FIELDS.message, form.message.trim());

      await fetch(GOOGLE_FORM_ACTION, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: payload.toString(),
      });

      setConfirmationPopup(submittedSnapshot);
      setStatus({
        type: 'success',
        message: 'Your message has been sent via Google Forms. Thank you for reaching out!',
      });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus({
        type: 'server-error',
        message:
          'Unable to reach Google Forms right now. Please open the form directly or use Email Me below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallback = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${form.fullName}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  const contactDetails = [
    {
      icon: MapPin,
      label: 'Location',
      value: PROFILE.contact.location,
      href: null,
      accent: 'var(--accent-emerald)',
      soft: 'var(--accent-emerald-soft)',
    },
    {
      icon: Mail,
      label: 'Email',
      value: PROFILE.contact.email,
      href: `mailto:${PROFILE.contact.email}`,
      accent: 'var(--accent-neon)',
      soft: 'var(--accent-neon-soft)',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: PROFILE.contact.phone,
      href: PROFILE.contact.phoneHref,
      accent: 'var(--accent-lime)',
      soft: 'var(--accent-lime-soft)',
    },
  ];

  return (
    <section
      id="contact"
      className="section cyber-grid-bg"
      style={{
        backgroundColor: 'var(--bg-main)',
        color: 'var(--text-main)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">10 / CONTACT</span>
          <h2 className="section-title">Let&apos;s Build &amp; Secure Together</h2>
          <p className="section-subtitle">
            Open to internships, entry-level opportunities, and technical conversations in Cybersecurity and Full Stack Web Development.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Left: Redesigned Theme-Aware Contact Information Card */}
          <motion.div
            className="glass-card contact-panel card-sec"
            style={{ borderTop: '3px solid var(--accent-neon)' }}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '0.45rem',
              }}
            >
              <h3 style={{ fontSize: '1.32rem', fontWeight: 800, color: 'var(--text-main)' }}>
                {PROFILE.contact.name}
              </h3>
              <span className="badge badge-sec font-mono" style={{ fontSize: '0.68rem' }}>
                <ShieldCheck size={12} />
                AVAILABLE
              </span>
            </div>

            <p
              style={{
                margin: '0 0 1.4rem',
                color: 'var(--accent-neon)',
                fontSize: '0.94rem',
                fontWeight: 600,
              }}
            >
              {PROFILE.professionalTitle}
            </p>

            {/* Structured Contact Info Rows */}
            <div style={{ display: 'grid', gap: '0.8rem', marginBottom: '1.5rem' }}>
              {contactDetails.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      padding: '0.75rem 0.9rem',
                      borderRadius: '0.75rem',
                      background: 'var(--bg-inset)',
                      border: '1px solid var(--border-subtle)',
                      minWidth: 0,
                    }}
                  >
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: '0.6rem',
                        display: 'grid',
                        placeItems: 'center',
                        background: item.soft,
                        color: item.accent,
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={17} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '0.68rem',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                        }}
                      >
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="break-anywhere"
                          style={{ color: 'var(--text-main)', fontSize: '0.93rem', fontWeight: 600 }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span style={{ color: 'var(--text-main)', fontSize: '0.93rem', fontWeight: 600 }}>
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Direct Contact Actions: Email, Call & WhatsApp */}
            <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div className="contact-actions-grid">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="btn btn-primary btn-sm"
                  style={{ justifyContent: 'center' }}
                >
                  <Mail size={15} />
                  Email Me
                </a>
                <a
                  href={PROFILE.contact.phoneHref}
                  className="btn btn-sec btn-sm"
                  style={{ justifyContent: 'center' }}
                >
                  <Phone size={15} />
                  Call Me
                </a>
              </div>

              <a
                href={PROFILE.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <WhatsAppIcon size={17} />
                Message Me on WhatsApp
                <ExternalLink size={13} />
              </a>
            </div>

            {/* Official Social Profile Links */}
            <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.08em',
                  marginBottom: '0.65rem',
                }}
              >
                PROFESSIONAL PROFILES
              </div>
              <div className="contact-actions-grid">
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-brand-btn"
                >
                  <GitHubBrandIcon size={17} />
                  <span>GitHub</span>
                  <ExternalLink size={12} color="var(--text-muted)" />
                </a>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-brand-btn"
                >
                  <span style={{ color: '#0A66C2', display: 'inline-flex' }}>
                    <LinkedInBrandIcon size={17} />
                  </span>
                  <span>LinkedIn</span>
                  <ExternalLink size={12} color="var(--text-muted)" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form (Google Forms Integration Preserved) */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            className="glass-card contact-panel card-dev"
            style={{
              display: 'grid',
              gap: '1rem',
              borderTop: '3px solid var(--accent-emerald)',
            }}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <label
                htmlFor="contact-fullName"
                style={{
                  display: 'block',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  marginBottom: '0.4rem',
                  color: 'var(--text-main)',
                }}
              >
                Full Name
              </label>
              <input
                id="contact-fullName"
                name="fullName"
                type="text"
                value={form.fullName}
                onChange={handleChange('fullName')}
                placeholder="Your full name"
                className={`input-field ${errors.fullName ? 'input-error' : ''}`}
                required
              />
              {errors.fullName && (
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: '#f43f5e' }}>
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                style={{
                  display: 'block',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  marginBottom: '0.4rem',
                  color: 'var(--text-main)',
                }}
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                placeholder="you@example.com"
                className={`input-field ${errors.email ? 'input-error' : ''}`}
                required
              />
              {errors.email && (
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: '#f43f5e' }}>
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                style={{
                  display: 'block',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  marginBottom: '0.4rem',
                  color: 'var(--text-main)',
                }}
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange('subject')}
                placeholder="Internship / Collaboration / Inquiry"
                className={`input-field ${errors.subject ? 'input-error' : ''}`}
                required
              />
              {errors.subject && (
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: '#f43f5e' }}>
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                style={{
                  display: 'block',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  marginBottom: '0.4rem',
                  color: 'var(--text-main)',
                }}
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Write your message here..."
                className={`input-field ${errors.message ? 'input-error' : ''}`}
                style={{ resize: 'vertical' }}
                required
              />
              {errors.message && (
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: '#f43f5e' }}>
                  {errors.message}
                </p>
              )}
            </div>

            {status.type === 'success' && (
              <div
                role="status"
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '0.65rem',
                  background: 'var(--accent-neon-soft)',
                  border: '1px solid var(--accent-neon-border)',
                  color: 'var(--accent-neon)',
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                }}
              >
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                <div>{status.message}</div>
              </div>
            )}

            {(status.type === 'error' || status.type === 'server-error') && (
              <div
                role="alert"
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '0.65rem',
                  background: 'rgba(244, 63, 94, 0.12)',
                  border: '1px solid rgba(244, 63, 94, 0.38)',
                  color: '#e11d48',
                  fontSize: '0.88rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                  <span>{status.message}</span>
                </div>
                {status.type === 'server-error' && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                    <a
                      href={GOOGLE_FORM_VIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sec btn-sm"
                    >
                      <ExternalLink size={14} />
                      Open Google Form
                    </a>
                    <a href={mailtoFallback} className="btn btn-outline btn-sm">
                      <Mail size={14} />
                      Open in Email App Instead
                    </a>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary"
              style={{
                width: '100%',
                opacity: submitting ? 0.7 : 1,
                cursor: submitting ? 'not-allowed' : 'pointer',
              }}
            >
              <Send size={16} />
              {submitting ? 'Sending Message...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>

      {confirmationPopup && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-confirmation-title"
          onClick={() => setConfirmationPopup(null)}
        >
          <div
            className="modal-panel"
            style={{ maxWidth: '480px', position: 'relative', textAlign: 'center' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="icon-btn"
              onClick={() => setConfirmationPopup(null)}
              aria-label="Close confirmation popup"
              style={{ position: 'absolute', top: '1.1rem', right: '1.1rem' }}
            >
              <X size={18} />
            </button>

            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '999px',
                margin: '0 auto 1rem',
                display: 'grid',
                placeItems: 'center',
                background: 'var(--accent-neon-soft)',
                border: '1px solid var(--accent-neon-border)',
                color: 'var(--accent-neon)',
              }}
            >
              <CheckCircle2 size={28} />
            </div>

            <h3
              id="contact-confirmation-title"
              style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}
            >
              Message Submitted!
            </h3>
            <p
              className="break-anywhere"
              style={{
                margin: '0 0 1.15rem',
                color: 'var(--text-secondary)',
                fontSize: '0.93rem',
              }}
            >
              Thank you, <strong style={{ color: 'var(--text-main)' }}>{confirmationPopup.fullName}</strong>. Your inquiry has been sent successfully and I&apos;ll reply to{' '}
              <strong style={{ color: 'var(--text-main)' }}>{confirmationPopup.email}</strong> soon.
            </p>

            <div
              style={{
                textAlign: 'left',
                padding: '0.85rem 1rem',
                borderRadius: '0.75rem',
                background: 'var(--bg-inset)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.84rem',
                color: 'var(--text-secondary)',
                marginBottom: '1.35rem',
              }}
            >
              <div>
                <strong style={{ color: 'var(--text-main)' }}>Subject:</strong>{' '}
                {confirmationPopup.subject}
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => setConfirmationPopup(null)}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
