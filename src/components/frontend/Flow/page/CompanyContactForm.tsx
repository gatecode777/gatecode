'use client';

import { useState } from 'react';
import { Arrow } from '../parts';

const empty = { firstName: '', lastName: '', email: '', phone: '', subject: '', message: '' };
type Field = keyof typeof empty;

/** The /contact page form: same fields and /api/company-contact contract as before. */
export default function CompanyContactForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const upd = (k: Field, v: string) => {
    let value = v;
    if (k === 'phone') {
      let digits = v.replace(/\D/g, '');
      if (digits.startsWith('91') && digits.length > 10) digits = digits.substring(2);
      else if (digits.startsWith('0') && digits.length > 10) digits = digits.substring(1);
      value = digits.slice(0, 10);
    }
    setForm((f) => ({ ...f, [k]: value }));
    if (errors[k])
      setErrors((e) => {
        const n = { ...e };
        delete n[k];
        return n;
      });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required';
    if (!form.lastName.trim()) e.lastName = 'Last name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form.email)) e.email = 'Invalid email address';
    if (form.phone.trim() && !/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = 'Invalid phone number';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch('/api/company-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setForm(empty);
      } else setErrors({ submit: data.message || 'Submission failed. Please try again.' });
    } catch {
      setErrors({ submit: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const field = (k: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, full = false) => (
    <label className={`fl-field${full ? ' fl-field--full' : ''}`}>
      <span className="fl-field__label">{label}</span>
      <input value={form[k]} onChange={(e) => upd(k, e.target.value)} aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <span className="fl-field__err" role="alert">{errors[k]}</span>}
    </label>
  );

  if (success)
    return (
      <div className="fl-form-card">
        <div className="fl-form__success" role="status">
          <span className="fl-form__tick" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h3>Message sent</h3>
          <p>Thank you! Your message has been submitted successfully. We&apos;ll get back to you within 24 hours.</p>
          <button type="button" className="fl-btn fl-btn--solid" onClick={() => setSuccess(false)}>
            <span>Send another</span>
          </button>
        </div>
      </div>
    );

  return (
    <div className="fl-form-card">
      <h3 className="fl-contact__h">Send us a message</h3>
      <form className="fl-form" onSubmit={submit} noValidate>
        {field('firstName', 'First name*', { autoComplete: 'given-name', placeholder: 'First name' })}
        {field('lastName', 'Last name*', { autoComplete: 'family-name', placeholder: 'Last name' })}
        {field('email', 'Email*', { type: 'email', autoComplete: 'email', placeholder: 'you@company.com' })}
        {field('phone', 'Phone', { type: 'tel', inputMode: 'numeric', autoComplete: 'tel-national', placeholder: '10-digit mobile', maxLength: 10 })}
        {field('subject', 'Subject*', { placeholder: 'What is it about?' }, true)}
        <label className="fl-field fl-field--full">
          <span className="fl-field__label">Message*</span>
          <textarea rows={4} placeholder="Tell us a little more…" value={form.message} onChange={(e) => upd('message', e.target.value)} aria-invalid={!!errors.message} />
          {errors.message && <span className="fl-field__err" role="alert">{errors.message}</span>}
        </label>
        {errors.submit && <p className="fl-field__err fl-field__err--submit" role="alert">{errors.submit}</p>}
        <button type="submit" className="fl-btn fl-btn--solid fl-form__submit" disabled={submitting}>
          <span>{submitting ? 'Sending…' : 'Send message'}</span>
          {!submitting && <Arrow />}
        </button>
      </form>
    </div>
  );
}
