import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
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

      // Google Forms does not return CORS headers, so no-cors submits the form payload directly from the browser.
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

  return (
    <section
      id="contact"
      className="section cyber-grid-bg"
      style={{
        backgroundColor: '#080D18',
        color: '#F8FAFC',
        borderTop: '1px solid rgba(56, 189, 248, 0.18)',
      }}
    >
      <div className="container">
        <div className="section-header">
          <span
            className="section-eyebrow"
            style={{
              background: 'rgba(56, 189, 248, 0.12)',
              borderColor: 'rgba(56, 189, 248, 0.3)',
              color: '#38BDF8',
            }}
          >
            10 / CONTACT
          </span>
          <h2 className="section-title" style={{ color: '#F8FAFC' }}>
            Let&apos;s Build &amp; Secure Together
          </h2>
          <p className="section-subtitle" style={{ color: '#94A3B8' }}>
            Open to internships, entry-level opportunities, and technical conversations in Full Stack Web Development and Cybersecurity.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left: Direct Contact Details & Quick Actions */}
          <div
            className="contact-panel"
            style={{
              background: 'rgba(18, 30, 48, 0.78)',
              border: '1px solid rgba(148, 163, 184, 0.18)',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#F8FAFC', marginBottom: '0.35rem' }}>
              {PROFILE.contact.name}
            </h3>
            <p style={{ margin: '0 0 1.4rem', color: '#22D3A6', fontSize: '0.92rem', fontWeight: 600 }}>
              {PROFILE.role}
            </p>

            <div style={{ display: 'grid', gap: '0.95rem', marginBottom: '1.6rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                <MapPin size={18} color="#38BDF8" style={{ flexShrink: 0 }} />
                <span style={{ color: '#CBD5E1', fontSize: '0.94rem' }}>{PROFILE.contact.location}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                <Mail size={18} color="#22D3A6" style={{ flexShrink: 0 }} />
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="break-anywhere"
                  style={{ color: '#F8FAFC', fontSize: '0.94rem' }}
                >
                  {PROFILE.contact.email}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                <Phone size={18} color="#38BDF8" style={{ flexShrink: 0 }} />
                <a href={PROFILE.contact.phoneHref} style={{ color: '#F8FAFC', fontSize: '0.94rem' }}>
                  {PROFILE.contact.phone}
                </a>
              </div>
            </div>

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
                className="btn btn-sm"
                style={{
                  background: 'rgba(34, 211, 166, 0.15)',
                  color: '#22D3A6',
                  borderColor: 'rgba(34, 211, 166, 0.35)',
                  justifyContent: 'center',
                }}
              >
                <Phone size={15} />
                Call Me
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
                style={{
                  background: 'rgba(16, 24, 39, 0.9)',
                  color: '#F8FAFC',
                  borderColor: 'rgba(148, 163, 184, 0.25)',
                  justifyContent: 'center',
                }}
              >
                <Linkedin size={15} />
                LinkedIn
                <ExternalLink size={12} />
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
                style={{
                  background: 'rgba(16, 24, 39, 0.9)',
                  color: '#F8FAFC',
                  borderColor: 'rgba(148, 163, 184, 0.25)',
                  justifyContent: 'center',
                }}
              >
                <Github size={15} />
                GitHub
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="contact-panel"
            style={{
              background: 'rgba(18, 30, 48, 0.78)',
              border: '1px solid rgba(148, 163, 184, 0.18)',
              display: 'grid',
              gap: '1rem',
            }}
          >
            <div>
              <label
                htmlFor="contact-fullName"
                style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.4rem', color: '#E2E8F0' }}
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
                style={{ background: '#0B1220', color: '#F8FAFC', borderColor: errors.fullName ? '#F43F5E' : 'rgba(148, 163, 184, 0.25)' }}
                required
              />
              {errors.fullName && (
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: '#FDA4AF' }}>
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.4rem', color: '#E2E8F0' }}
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
                style={{ background: '#0B1220', color: '#F8FAFC', borderColor: errors.email ? '#F43F5E' : 'rgba(148, 163, 184, 0.25)' }}
                required
              />
              {errors.email && (
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: '#FDA4AF' }}>
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.4rem', color: '#E2E8F0' }}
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
                style={{ background: '#0B1220', color: '#F8FAFC', borderColor: errors.subject ? '#F43F5E' : 'rgba(148, 163, 184, 0.25)' }}
                required
              />
              {errors.subject && (
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: '#FDA4AF' }}>
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.4rem', color: '#E2E8F0' }}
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
                style={{
                  background: '#0B1220',
                  color: '#F8FAFC',
                  borderColor: errors.message ? '#F43F5E' : 'rgba(148, 163, 184, 0.25)',
                  resize: 'vertical',
                }}
                required
              />
              {errors.message && (
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: '#FDA4AF' }}>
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
                  background: 'rgba(34, 211, 166, 0.14)',
                  border: '1px solid rgba(34, 211, 166, 0.35)',
                  color: '#22D3A6',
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
                  background: 'rgba(244, 63, 94, 0.14)',
                  border: '1px solid rgba(244, 63, 94, 0.38)',
                  color: '#FDA4AF',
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
                      className="btn btn-sm"
                      style={{
                        background: 'rgba(34, 211, 166, 0.16)',
                        color: '#22D3A6',
                        borderColor: 'rgba(34, 211, 166, 0.35)',
                      }}
                    >
                      <ExternalLink size={14} />
                      Open Google Form
                    </a>
                    <a
                      href={mailtoFallback}
                      className="btn btn-sm"
                      style={{
                        background: 'rgba(56, 189, 248, 0.18)',
                        color: '#38BDF8',
                        borderColor: 'rgba(56, 189, 248, 0.35)',
                      }}
                    >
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
          </form>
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
                background: 'var(--accent-sec-soft)',
                border: '1px solid var(--accent-sec-border)',
                color: 'var(--accent-sec)',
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
