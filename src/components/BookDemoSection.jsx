'use client';

import React, { useState } from 'react';
import { Sparkles, Building, Phone, Mail, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';

export default function BookDemoSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    showroomName: '',
    city: '',
    phone: '',
    storesCount: '1-3',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="book-demo"
      style={{
        position: 'relative',
        padding: '120px 24px 100px',
        backgroundColor: '#070609',
        borderTop: '1px solid rgba(212, 168, 83, 0.2)',
        overflow: 'hidden',
      }}
    >
      <div 
        style={{
          position: 'absolute',
          bottom: '0',
          right: '10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 168, 83, 0.08) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '50px',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Value Pitch */}
          <div>
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: '20px',
                background: 'rgba(212, 168, 83, 0.1)',
                border: '1px solid rgba(212, 168, 83, 0.3)',
                color: 'var(--gold-light)',
                fontSize: '0.75rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                marginBottom: '18px',
              }}
            >
              <Sparkles size={13} color="var(--gold-primary)" />
              <span>Tailored For Indian Jewellery Retailers</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.3rem, 4.2vw, 3.4rem)',
                fontWeight: 300,
                lineHeight: 1.2,
                color: '#fff',
                marginBottom: '20px',
              }}
            >
              Ready to Upgrade Your <span className="gold-text-gradient">Jewellery Chain</span>?
            </h2>

            <p style={{ fontSize: '1.08rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '32px' }}>
              Experience a private 1-on-1 walkthrough conducted by jewellery domain experts. See how Moual automates your bullion ledger, secures your inventory with RFID, and accelerates counter sales.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle size={18} color="var(--gold-primary)" />
                <span style={{ color: '#FAF9F6', fontSize: '0.95rem' }}>Complimentary data migration from legacy jewellery software</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle size={18} color="var(--gold-primary)" />
                <span style={{ color: '#FAF9F6', fontSize: '0.95rem' }}>Full on-site staff training and barcode tag calibration</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle size={18} color="var(--gold-primary)" />
                <span style={{ color: '#FAF9F6', fontSize: '0.95rem' }}>Dedicated 24/7 Priority Support Desk for festive rush seasons</span>
              </div>
            </div>
          </div>

          {/* Right Column: Demo Form */}
          <div className="glass-panel" style={{ padding: '40px' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 10px' }}>
                <div 
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid #10B981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}
                >
                  <ShieldCheck size={32} color="#10B981" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#fff', marginBottom: '12px' }}>
                  VIP Consultation Reserved
                </h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.95rem' }}>
                  Thank you. Our jewellery solutions director will contact you within 2 business hours to schedule your personalized showroom walkthrough.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: '#fff', marginBottom: '6px' }}>
                  Schedule Showroom Walkthrough
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
                  Join over 450+ modern jewellers across India powered by Moual.
                </p>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--gold-light)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Proprietor / Managing Director Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Soni"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(212, 168, 83, 0.3)',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--gold-light)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Jewellery Showroom / Brand Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Soni & Sons Jewellers"
                    value={formData.showroomName}
                    onChange={e => setFormData({ ...formData, showroomName: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(212, 168, 83, 0.3)',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--gold-light)', textTransform: 'uppercase', marginBottom: '6px' }}>
                      City / Location
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mumbai / Jaipur"
                      value={formData.city}
                      onChange={e => setFormData({ ...formData, city: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(212, 168, 83, 0.3)',
                        color: '#fff',
                        fontSize: '0.92rem',
                        outline: 'none',
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--gold-light)', textTransform: 'uppercase', marginBottom: '6px' }}>
                      Contact Mobile (WhatsApp)
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(212, 168, 83, 0.3)',
                        color: '#fff',
                        fontSize: '0.92rem',
                        outline: 'none',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--gold-light)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Number of Showroom Outlets
                  </label>
                  <select
                    value={formData.storesCount}
                    onChange={e => setFormData({ ...formData, storesCount: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      background: '#121017',
                      border: '1px solid rgba(212, 168, 83, 0.3)',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  >
                    <option value="1">1 Flagship Showroom</option>
                    <option value="2-4">2 to 4 Showrooms</option>
                    <option value="5-15">5 to 15 Retail Outlets</option>
                    <option value="15+">15+ Nationwide Chain</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn-gold-primary"
                  style={{ marginTop: '10px', justifyContent: 'center', width: '100%' }}
                >
                  <span>Request Private VIP Walkthrough</span>
                  <Sparkles size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
