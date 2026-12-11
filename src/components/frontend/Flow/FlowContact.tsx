'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { contactFor } from './looks';
import Link from 'next/link';
import { Arrow, Eyebrow, Words, type CSSVars } from './parts';
import SmokeField from './SmokeField';

const startSteps = [
  { title: 'Understanding Your Vision', desc: 'We begin by understanding your goals, challenges, and expectations to align with your business needs.' },
  { title: 'Requirement Analysis', desc: 'Our experts evaluate your requirements and identify the best approach for optimal results.' },
  { title: 'Strategic Planning', desc: 'We create a clear, structured plan with timelines, technologies, and execution strategy.' },
  { title: 'Execution & Delivery', desc: 'Our team delivers high-quality solutions while ensuring performance, accuracy, and timely completion.' },
];

const empty = { projectDetails: '', name: '', email: '', phone: '', agreePrivacy: false, requestNda: false };

/** Closing CTA + project enquiry form (same /api/contact contract as ContactSection). */
type ContactProps = {
  /** Eyebrow number, e.g. "09". */
  index?: string;
  eyebrow?: string;
  /** Heading; the last two words are highlighted. */
  title?: string;
  /** Chapter name in the corner indicator. */
  chapter?: string;
  /** Section id (anchor). */
  id?: string;
};

export default function FlowContact({ index = '09', eyebrow = 'Start a project', title = 'Have a project in mind?', chapter = 'Contact', id = 'contact' }: ContactProps = {}) {
  const words = title.split(' ');
  const path = usePathname();
  // the homepage keeps its original vortex; every other page gets its own pair
  const mix = path && path !== "/" ? contactFor(path) : null;
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const upd = (k: keyof typeof empty, v: string | boolean) => {
    let finalVal = v;
    if (k === 'phone' && typeof v === 'string') {
      let digits = v.replace(/\D/g, '');
      if (digits.startsWith('91') && digits.length > 10) digits = digits.substring(2);
      else if (digits.startsWith('0') && digits.length > 10) digits = digits.substring(1);
      finalVal = digits.slice(0, 10);
    }
    setForm((f) => ({ ...f, [k]: finalVal }));
    if (errors[k]) setErrors((e) => {
      const n = { ...e };
      delete n[k];
      return n;
    });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.projectDetails.trim()) e.projectDetails = 'Please describe your project or requirements';
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form.email)) e.email = 'Invalid email address';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = 'Invalid phone number';
    if (!form.agreePrivacy) e.agreePrivacy = 'You must agree to the Privacy Policy';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const d = await res.json();
      if (d.success) {
        setSuccess(true);
        setForm(empty);
      } else {
        setErrors({ submit: d.message || 'Submission failed. Please try again.' });
      }
    } catch {
      setErrors({ submit: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="fl-contact" id={id} data-zone="ink" data-chapter={chapter} aria-labelledby="fl-cta-title">
      <div className="fl-wrap">
        <div className="fl-cta">
          <div className="fl-cta__smoke" aria-hidden="true">
            {mix ? (
              <SmokeField shapes={mix.shapes} auto={mix.look.auto} count={45000} pitch={-0.85} spin={0.12} color={mix.look.color} size={mix.look.size} className="fl-smoke-fill" />
            ) : (
              <SmokeField shapes={['vortex']} count={45000} pitch={-0.85} spin={0.12} className="fl-smoke-fill" />
            )}
          </div>
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <h2 id="fl-cta-title" className="fl-cta__title" data-reveal="words">
            <Words text={title} accent={[words.length - 2, words.length - 1]} />
          </h2>
          <div className="fl-cta__row">
            <p data-reveal style={{ '--d': 140 } as CSSVars}>
              Let&apos;s build something great together. Tell us about your requirements, and our team will connect
              with you to create the right solution for your business.
            </p>
            <Link href="/get-started#start-form" className="fl-orb" data-magnetic="0.35" data-reveal="fade" style={{ '--d': 220 } as CSSVars}>
              <span>Get started</span>
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="fl-contact__grid">
          <div className="fl-contact__steps">
            <h3 className="fl-contact__h" data-reveal>
              How We Get Started
            </h3>
            <ol>
              {startSteps.map((s, i) => (
                <li key={s.title} data-reveal style={{ '--d': 80 * i } as CSSVars}>
                  <span className="fl-contact__num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4>{s.title}</h4>
                    <p>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="fl-form-card" data-reveal style={{ '--d': 120 } as CSSVars}>
            <h3 className="fl-contact__h">Let&apos;s Build Something Great Together</h3>
            {success ? (
              <div className="fl-form__success" role="status">
                <span className="fl-form__tick" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h4>Request Submitted!</h4>
                <p>Thank you! Our team will contact you within 24 hours.</p>
                <button type="button" className="fl-btn fl-btn--solid" onClick={() => setSuccess(false)}>
                  <span>Submit another</span>
                </button>
              </div>
            ) : (
              <form className="fl-form" onSubmit={handleSubmit} noValidate>
                <label className="fl-field fl-field--full">
                  <span className="fl-field__label">Project Details*</span>
                  <textarea
                    rows={3}
                    placeholder="Share your project details or business needs..."
                    value={form.projectDetails}
                    onChange={(e) => upd('projectDetails', e.target.value)}
                    aria-invalid={!!errors.projectDetails}
                  />
                  {errors.projectDetails && <span className="fl-field__err" role="alert">{errors.projectDetails}</span>}
                </label>
                <label className="fl-field">
                  <span className="fl-field__label">Name*</span>
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) => upd('name', e.target.value)}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <span className="fl-field__err" role="alert">{errors.name}</span>}
                </label>
                <label className="fl-field">
                  <span className="fl-field__label">Business Email*</span>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="Type your email"
                    value={form.email}
                    onChange={(e) => upd('email', e.target.value)}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <span className="fl-field__err" role="alert">{errors.email}</span>}
                </label>
                <label className="fl-field">
                  <span className="fl-field__label">Phone Number*</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="Enter contact number"
                    value={form.phone}
                    maxLength={10}
                    onChange={(e) => upd('phone', e.target.value)}
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && <span className="fl-field__err" role="alert">{errors.phone}</span>}
                </label>
                <div className="fl-checks">
                  <label className="fl-check">
                    <input type="checkbox" checked={form.agreePrivacy} onChange={(e) => upd('agreePrivacy', e.target.checked)} />
                    <span>
                      I agree to the <Link href="/privacy-policy">Privacy Policy</Link>
                    </span>
                  </label>
                  <label className="fl-check">
                    <input type="checkbox" checked={form.requestNda} onChange={(e) => upd('requestNda', e.target.checked)} />
                    <span>Send me a non-disclosure agreement (NDA) before I share project details</span>
                  </label>
                  {errors.agreePrivacy && <span className="fl-field__err" role="alert">{errors.agreePrivacy}</span>}
                </div>
                {errors.submit && <p className="fl-field__err fl-field__err--submit" role="alert">{errors.submit}</p>}
                <button type="submit" className="fl-btn fl-btn--solid fl-form__submit" disabled={submitting} data-magnetic="0.15">
                  <span>{submitting ? 'Submitting…' : 'Submit Your Request'}</span>
                  {!submitting && <Arrow />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
