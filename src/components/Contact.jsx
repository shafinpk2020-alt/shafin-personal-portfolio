import React, { useState } from 'react';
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
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', referenceId: null });
  const [submitting, setSubmitting] = useState(false);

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
        referenceId: null,
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '', referenceId: null });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data || data.success !== true) {
        const errorText =
          (data && data.error) ||
          `Server returned status ${res.status}. Your message was not recorded.`;
        setStatus({
          type: 'server-error',
          message: errorText,
          referenceId: null,
        });
        return;
      }

      setStatus({
        type: 'success',
        message: 'Your message has been validated and recorded successfully.',
        referenceId: data.referenceId,
      });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus({
        type: 'server-error',
        message:
          'Unable to reach the contact backend right now. No fake confirmation was recorded—please use Email Me directly below.',
        referenceId: null,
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

        <div className="grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
          {/* Left: Direct Contact Details & Quick Actions */}
          <div
            style={{
              background: 'rgba(18, 30, 48, 0.78)',
              border: '1px solid rgba(148, 163, 184, 0.18)',
              borderRadius: '1rem',
              padding: '1.75rem',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#F8FAFC', marginBottom: '0.35rem' }}>
              {PROFILE.contact.name}
            </h3>
            <p style={{ margin: '0 0 1.4rem', color: '#22D3A6', fontSize: '0.92rem', fontWeight: 600 }}>
              {PROFILE.role}
            </p>

            <div style={{ display: 'grid', gap: '0.95rem', marginBottom: '1.6rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <MapPin size={18} color="#38BDF8" />
                <span style={{ color: '#CBD5E1', fontSize: '0.94rem' }}>{PROFILE.contact.location}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={18} color="#22D3A6" />
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  style={{ color: '#F8FAFC', fontSize: '0.94rem' }}
                >
                  {PROFILE.contact.email}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={18} color="#38BDF8" />
                <a href={PROFILE.contact.phoneHref} style={{ color: '#F8FAFC', fontSize: '0.94rem' }}>
                  {PROFILE.contact.phone}
                </a>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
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
            style={{
              background: 'rgba(18, 30, 48, 0.78)',
              border: '1px solid rgba(148, 163, 184, 0.18)',
              borderRadius: '1rem',
              padding: '1.75rem',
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
                <div>
                  <div>{status.message}</div>
                  {status.referenceId && (
                    <div className="font-mono" style={{ fontSize: '0.76rem', marginTop: '0.25rem' }}>
                      Reference ID: {status.referenceId}
                    </div>
                  )}
                </div>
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
                  <a
                    href={mailtoFallback}
                    className="btn btn-sm"
                    style={{
                      alignSelf: 'flex-start',
                      background: 'rgba(56, 189, 248, 0.18)',
                      color: '#38BDF8',
                      borderColor: 'rgba(56, 189, 248, 0.35)',
                    }}
                  >
                    <Mail size={14} />
                    Open in Email App Instead
                  </a>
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
    </section>
  );
}
