'use client';

import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, ShieldCheck, Mail, User, Store, Phone, ArrowRight, Loader2 } from 'lucide-react';

export default function BookDemoModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    shopName: '',
    phone: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [responseMsg, setResponseMsg] = useState('');
  const [demoCreds, setDemoCreds] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setResponseMsg('');

    try {
      const res = await fetch('/api/book-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to submit demo request.');
      }

      setStatus('success');
      setResponseMsg(data.message || 'Your demo credentials have been sent!');
      if (data.credentials) {
        setDemoCreds(data.credentials);
      }
    } catch (err) {
      setStatus('error');
      setResponseMsg(err.message || 'Something went wrong. Please try again.');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setResponseMsg('');
    setDemoCreds(null);
    setFormData({ name: '', email: '', shopName: '', phone: '' });
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: 'rgba(5, 5, 7, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
      onClick={onClose}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '540px',
          background: 'linear-gradient(145deg, #0e0e14 0%, #07070a 100%)',
          border: '1px solid rgba(212, 168, 83, 0.35)',
          borderRadius: '24px',
          boxShadow: '0 25px 80px rgba(0, 0, 0, 0.8), 0 0 50px rgba(212, 168, 83, 0.15)',
          padding: ' clamp(24px, 5vw, 40px)',
          color: '#ECEBE8',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Ambient Gold Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-20%',
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212, 168, 83, 0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'rgba(255, 255, 255, 0.7)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#fff';
            e.currentTarget.style.borderColor = 'var(--gold-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
          }}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(212, 168, 83, 0.12)',
                border: '1px solid var(--gold-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                color: 'var(--gold-primary)',
              }}
            >
              <CheckCircle2 size={36} />
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.75rem',
                fontWeight: 300,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
                marginBottom: '10px',
              }}
            >
              Demo Credentials Dispatched
            </h3>

            <p
              style={{
                fontSize: '0.92rem',
                color: 'rgba(255, 255, 255, 0.75)',
                lineHeight: 1.6,
                marginBottom: '24px',
              }}
            >
              We have dispatched your 14-day software trial credentials to{' '}
              <strong style={{ color: 'var(--gold-primary)' }}>{formData.email}</strong> from{' '}
              <span style={{ color: '#fff', textDecoration: 'underline' }}>moualerp@gmail.com</span>.
            </p>

            {demoCreds && (
              <div
                style={{
                  background: 'rgba(212, 168, 83, 0.06)',
                  border: '1px solid rgba(212, 168, 83, 0.25)',
                  borderRadius: '16px',
                  padding: '18px 22px',
                  textAlign: 'left',
                  marginBottom: '24px',
                  fontSize: '0.88rem',
                }}
              >
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.15em', color: 'var(--gold-primary)', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 600 }}>
                  Instant Trial Credentials
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.6)' }}>Portal:</span>
                  <a href={demoCreds.portalUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--gold-light)', textDecoration: 'none' }}>
                    {demoCreds.portalUrl}
                  </a>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.6)' }}>Username:</span>
                  <span style={{ color: '#fff', fontWeight: 500 }}>{demoCreds.username}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.6)' }}>Password:</span>
                  <span style={{ color: 'var(--gold-primary)', fontFamily: 'monospace', fontWeight: 600 }}>{demoCreds.password}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'rgba(255,255,255,0.6)' }}>Valid For:</span>
                  <span style={{ color: '#4ade80' }}>14 Days (Full Access)</span>
                </div>
              </div>
            )}

            <button
              onClick={onClose}
              style={{
                padding: '14px 36px',
                background: 'var(--gold-primary)',
                color: '#050507',
                border: 'none',
                borderRadius: '30px',
                fontSize: '0.88rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                cursor: 'pointer',
                textTransform: 'uppercase',
                boxShadow: '0 8px 24px rgba(212, 168, 83, 0.35)',
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            {/* Modal Header */}
            <div style={{ marginBottom: '24px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 12px',
                  borderRadius: '20px',
                  background: 'rgba(212, 168, 83, 0.1)',
                  border: '1px solid rgba(212, 168, 83, 0.25)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.18em',
                  color: 'var(--gold-primary)',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}
              >
                <Sparkles size={12} />
                <span>Instant Access Trial</span>
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  fontWeight: 300,
                  color: '#FFFFFF',
                  letterSpacing: '0.04em',
                  margin: 0,
                  lineHeight: 1.25,
                }}
              >
                Book Your Software Demo
              </h2>
              <p
                style={{
                  fontSize: '0.86rem',
                  color: 'rgba(255, 255, 255, 0.65)',
                  margin: '8px 0 0',
                  lineHeight: 1.5,
                }}
              >
                Enter your details to receive automated trial credentials and test India’s first AI Jewellery ERP.
              </p>
            </div>

            {/* Error Banner */}
            {status === 'error' && (
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '12px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#fca5a5',
                  fontSize: '0.82rem',
                  marginBottom: '18px',
                }}
              >
                {responseMsg}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Full Name */}
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.74rem',
                    letterSpacing: '0.14em',
                    color: 'rgba(255, 255, 255, 0.8)',
                    textTransform: 'uppercase',
                    marginBottom: '6px',
                  }}
                >
                  Full Name *
                </label>
                <div style={{ position: 'relative' }}>
                  <User
                    size={16}
                    style={{
                      position: 'absolute',
                      left: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'rgba(212, 168, 83, 0.6)',
                    }}
                  />
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rajesh Kumar"
                    style={{
                      width: '100%',
                      padding: '13px 14px 13px 42px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(212, 168, 83, 0.25)',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--gold-primary)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(212, 168, 83, 0.25)')}
                  />
                </div>
              </div>

              {/* Work Email */}
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.74rem',
                    letterSpacing: '0.14em',
                    color: 'rgba(255, 255, 255, 0.8)',
                    textTransform: 'uppercase',
                    marginBottom: '6px',
                  }}
                >
                  Email Address * <span style={{ color: 'var(--gold-primary)', fontSize: '0.68rem' }}>(Credentials will be sent here)</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail
                    size={16}
                    style={{
                      position: 'absolute',
                      left: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'rgba(212, 168, 83, 0.6)',
                    }}
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. rajesh@jewellers.com"
                    style={{
                      width: '100%',
                      padding: '13px 14px 13px 42px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(212, 168, 83, 0.25)',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--gold-primary)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(212, 168, 83, 0.25)')}
                  />
                </div>
              </div>

              {/* Jewellery Store Name & Phone (2 Cols) */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      letterSpacing: '0.14em',
                      color: 'rgba(255, 255, 255, 0.8)',
                      textTransform: 'uppercase',
                      marginBottom: '6px',
                    }}
                  >
                    Jewellery Store *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Store
                      size={15}
                      style={{
                        position: 'absolute',
                        left: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'rgba(212, 168, 83, 0.6)',
                      }}
                    />
                    <input
                      type="text"
                      name="shopName"
                      required
                      value={formData.shopName}
                      onChange={handleChange}
                      placeholder="e.g. Surya Gold"
                      style={{
                        width: '100%',
                        padding: '13px 12px 13px 38px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(212, 168, 83, 0.25)',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '0.86rem',
                        outline: 'none',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'var(--gold-primary)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(212, 168, 83, 0.25)')}
                    />
                  </div>
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      letterSpacing: '0.14em',
                      color: 'rgba(255, 255, 255, 0.8)',
                      textTransform: 'uppercase',
                      marginBottom: '6px',
                    }}
                  >
                    WhatsApp / Phone
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Phone
                      size={15}
                      style={{
                        position: 'absolute',
                        left: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'rgba(212, 168, 83, 0.6)',
                      }}
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      style={{
                        width: '100%',
                        padding: '13px 12px 13px 38px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(212, 168, 83, 0.25)',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '0.86rem',
                        outline: 'none',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'var(--gold-primary)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(212, 168, 83, 0.25)')}
                    />
                  </div>
                </div>
              </div>

              {/* Security & Sender Notice */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.76rem',
                  color: 'rgba(255, 255, 255, 0.55)',
                  marginTop: '4px',
                }}
              >
                <ShieldCheck size={14} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
                <span>Automated dispatch powered by moualerp@gmail.com</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'loading'}
                style={{
                  marginTop: '10px',
                  padding: '16px 28px',
                  background: 'linear-gradient(135deg, #D4A853 0%, #B8860B 100%)',
                  color: '#050507',
                  border: 'none',
                  borderRadius: '14px',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                  textTransform: 'uppercase',
                  boxShadow: '0 10px 30px rgba(212, 168, 83, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  opacity: status === 'loading' ? 0.7 : 1,
                  transition: 'transform 0.2s, box-shadow 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (status !== 'loading') e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Provisioning Trial...</span>
                  </>
                ) : (
                  <>
                    <span>Get Instant Trial Access</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
