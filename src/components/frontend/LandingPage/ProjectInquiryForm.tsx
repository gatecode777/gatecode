'use client';

import React, { useState } from 'react';
import { Send, CheckCircle, Loader2 } from 'lucide-react';

interface ProjectInquiryFormProps {
  buttonBg?: string;
}

// ─── Inline style objects for layout-critical rules ───────────────────────────
const cardStyle: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '12px',
  padding: '36px 32px',
  boxShadow: '0 8px 24px rgba(15, 185, 177, 0.12)',
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'left',
  height: '100%',
  boxSizing: 'border-box',
  fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
};

const titleStyle: React.CSSProperties = {
  fontSize: '24px',
  fontWeight: 800,
  color: '#eaf2fb',
  marginBottom: '8px',
  lineHeight: 1.3,
  letterSpacing: '-0.01em',
};

const subtitleStyle: React.CSSProperties = {
  fontSize: '15px',
  color: 'rgba(234, 242, 251, 0.6)',
  marginBottom: '24px',
  lineHeight: 1.5,
};

const errorStyle: React.CSSProperties = {
  background: '#fef2f2',
  border: '1px solid #fecaca',
  color: '#dc2626',
  fontSize: '13px',
  padding: '10px 14px',
  borderRadius: '8px',
  marginBottom: '16px',
};

const formStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  width: '100%',
};

const fieldGroupStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  width: '100%',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '13px',
  fontWeight: 600,
  color: '#eaf2fb',
  lineHeight: 1.4,
  letterSpacing: '0.01em',
};

const inputStyle: React.CSSProperties = {
  display: 'block',
  width: '100%',
  height: '46px',
  padding: '0 14px',
  border: '1.5px solid rgba(255, 255, 255, 0.14)',
  borderRadius: '8px',
  fontSize: '14px',
  fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
  color: '#eaf2fb',
  backgroundColor: 'rgba(255, 255, 255, 0.04)',
  outline: 'none',
  transition: 'all 0.2s ease',
  boxSizing: 'border-box',
};

const selectStyle: React.CSSProperties = {
  ...inputStyle,
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 14px center',
  paddingRight: '40px',
  cursor: 'pointer',
  appearance: 'none',
  WebkitAppearance: 'none',
  MozAppearance: 'none',
};

// ─────────────────────────────────────────────────────────────────────────────

export default function ProjectInquiryForm({
  buttonBg = '#0fb9b1',
}: ProjectInquiryFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    requirement: '',
    budget: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const clearFieldError = (name: string) => {
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (serverError) setServerError('');
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors: Record<string, string> = {};
    if (!formData.name.trim()) {
      errors.name = 'Please enter your name';
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Please enter your phone number';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      errors.phone = 'Enter a valid 10-digit mobile number starting with 6–9';
    }
    if (!formData.email.trim()) {
      errors.email = 'Please enter your business email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.requirement) {
      errors.requirement = 'Please select what you need';
    }
    if (!formData.budget) {
      errors.budget = 'Please select your budget range';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setServerError('');
    setFieldErrors({});

    try {
      const res = await fetch('/api/client-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          requirement: formData.requirement,
          budget: formData.budget,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setServerError(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setServerError('Failed to submit form. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const getInputStyle = (fieldName: string): React.CSSProperties => {
    const hasError = !!fieldErrors[fieldName];
    const isFocused = focusedField === fieldName;
    return {
      ...inputStyle,
      border: hasError
        ? '1.5px solid #ef4444'
        : isFocused
        ? '1.5px solid #0fb9b1'
        : '1.5px solid rgba(255, 255, 255, 0.14)',
      boxShadow: hasError
        ? '0 0 0 3px rgba(239, 68, 68, 0.12)'
        : isFocused
        ? '0 0 0 3px rgba(15, 185, 177, 0.15)'
        : 'none',
      backgroundColor: isFocused ? 'rgba(15, 185, 177, 0.06)' : 'rgba(255, 255, 255, 0.04)',
    };
  };

  const getSelectStyle = (fieldName: string): React.CSSProperties => {
    const hasError = !!fieldErrors[fieldName];
    const isFocused = focusedField === fieldName;
    return {
      ...selectStyle,
      border: hasError
        ? '1.5px solid #ef4444'
        : isFocused
        ? '1.5px solid #0fb9b1'
        : '1.5px solid rgba(255, 255, 255, 0.14)',
      boxShadow: hasError
        ? '0 0 0 3px rgba(239, 68, 68, 0.12)'
        : isFocused
        ? '0 0 0 3px rgba(15, 185, 177, 0.15)'
        : 'none',
      backgroundColor: isFocused ? 'rgba(15, 185, 177, 0.06)' : 'rgba(255, 255, 255, 0.04)',
    };
  };

  if (submitted) {
    return (
      <div style={{ ...cardStyle, alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '48px 24px' }}>
        <CheckCircle size={48} style={{ color: '#10b981', marginBottom: '16px' }} />
        <h3 style={{ ...titleStyle, marginBottom: '10px' }}>Thank You!</h3>
        <p style={{ ...subtitleStyle, marginBottom: '24px' }}>Your inquiry has been received. Our team will get back to you shortly.</p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: '', phone: '', email: '', requirement: '', budget: '' });
            setFieldErrors({});
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            height: '48px',
            padding: '0 24px',
            background: buttonBg,
            border: 'none',
            borderRadius: '8px',
            color: '#ffffff',
            fontSize: '15px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
          }}
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>Get a Project Estimate</h3>
      <p style={subtitleStyle}>Fill out the details below and we&apos;ll get back to you promptly.</p>

      {serverError && <div style={errorStyle}>{serverError}</div>}

      <form onSubmit={handleSubmit} style={formStyle} noValidate>

        {/* 1. Name */}
        <div style={fieldGroupStyle}>
          <label htmlFor="inquiry-name" style={labelStyle}>
            Name <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            id="inquiry-name"
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField(null)}
            required
            style={getInputStyle('name')}
          />
          {fieldErrors.name && (
            <span style={{ fontSize: '12px', color: '#ef4444', fontWeight: 500 }}>
              {fieldErrors.name}
            </span>
          )}
        </div>

        {/* 2. Phone */}
        <div style={fieldGroupStyle}>
          <label htmlFor="inquiry-phone" style={labelStyle}>
            Phone <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            name="phone"
            placeholder="10-digit mobile number"
            value={formData.phone}
            inputMode="numeric"
            maxLength={10}
            onKeyDown={e => {
              // If the field is empty, block keys 0-5 as the first digit
              if (formData.phone.length === 0 && /^[012345]$/.test(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={e => {
              const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
              setFormData(prev => ({ ...prev, phone: digits }));
              clearFieldError('phone');
            }}
            onFocus={() => setFocusedField('phone')}
            onBlur={() => setFocusedField(null)}
            required
            style={getInputStyle('phone')}
          />
          {fieldErrors.phone && (
            <span style={{ fontSize: '12px', color: '#ef4444', fontWeight: 500 }}>
              {fieldErrors.phone}
            </span>
          )}
        </div>

        {/* 3. Business Email */}
        <div style={fieldGroupStyle}>
          <label htmlFor="inquiry-email" style={labelStyle}>
            Business Email <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            id="inquiry-email"
            type="email"
            name="email"
            placeholder="name@company.com"
            value={formData.email}
            onChange={handleChange}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            required
            style={getInputStyle('email')}
          />
          {fieldErrors.email && (
            <span style={{ fontSize: '12px', color: '#ef4444', fontWeight: 500 }}>
              {fieldErrors.email}
            </span>
          )}
        </div>

        {/* 4. What do you need? */}
        <div style={fieldGroupStyle}>
          <label htmlFor="inquiry-requirement" style={labelStyle}>
            What do you need? <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <select
            id="inquiry-requirement"
            name="requirement"
            value={formData.requirement}
            onChange={handleChange}
            onFocus={() => setFocusedField('requirement')}
            onBlur={() => setFocusedField(null)}
            required
            style={getSelectStyle('requirement')}
          >
            <option value="" disabled>Select requirement...</option>
            <option value="New Website">New Website</option>
            <option value="eCommerce Store">eCommerce Store</option>
            <option value="Website Redesign">Website Redesign</option>
            <option value="Web Application">Web Application</option>
            <option value="Not sure">Not sure</option>
          </select>
          {fieldErrors.requirement && (
            <span style={{ fontSize: '12px', color: '#ef4444', fontWeight: 500 }}>
              {fieldErrors.requirement}
            </span>
          )}
        </div>

        {/* 5. Budget range */}
        <div style={fieldGroupStyle}>
          <label htmlFor="inquiry-budget" style={labelStyle}>
            Budget range <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <select
            id="inquiry-budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            onFocus={() => setFocusedField('budget')}
            onBlur={() => setFocusedField(null)}
            required
            style={getSelectStyle('budget')}
          >
            <option value="" disabled>Select budget range...</option>
            <option value="Under ₹50k">Under ₹50k</option>
            <option value="₹50k–₹1.5L">₹50k–₹1.5L</option>
            <option value="₹1.5L–₹5L">₹1.5L–₹5L</option>
            <option value="₹5L+">₹5L+</option>
          </select>
          {fieldErrors.budget && (
            <span style={{ fontSize: '12px', color: '#ef4444', fontWeight: 500 }}>
              {fieldErrors.budget}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            width: '100%',
            height: '48px',
            padding: '0 24px',
            background: submitting ? '#94a3b8' : buttonBg,
            border: 'none',
            borderRadius: '8px',
            color: '#ffffff',
            fontSize: '15px',
            fontWeight: 700,
            fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
            cursor: submitting ? 'not-allowed' : 'pointer',
            marginTop: '8px',
            boxShadow: '0 4px 14px rgba(15, 185, 177, 0.25)',
            transition: 'opacity 0.2s ease, transform 0.15s ease',
            letterSpacing: '0.01em',
          }}
        >
          {submitting ? (
            <>
              <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Submitting...
            </>
          ) : (
            <>
              <Send size={18} /> Submit Requirement
            </>
          )}
        </button>
      </form>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
