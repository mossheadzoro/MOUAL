'use client';

import React from 'react';
import { ShieldCheck, Phone, Mail, MapPin, Sparkles, Heart } from 'lucide-react';

export default function LuxuryFooter() {
  return (
    <footer
      style={{
        backgroundColor: '#030305',
        borderTop: '1px solid rgba(212, 168, 83, 0.25)',
        padding: '80px 24px 40px',
        position: 'relative',
        zIndex: 20,
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '40px',
            marginBottom: '60px',
          }}
        >
          {/* Brand Col */}
          <div style={{ maxWidth: '320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div 
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: '2px solid var(--gold-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(212, 168, 83, 0.1)',
                }}
              >
                <img src="/assets/RING 2.webp" alt="Moual Icon" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
              </div>
              <span 
                style={{ 
                  fontFamily: 'var(--font-display)', 
                  fontSize: '1.6rem', 
                  fontWeight: 300, 
                  letterSpacing: '0.1em',
                  background: 'var(--gold-gradient)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                MOUAL
              </span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '20px' }}>
              India&apos;s First AI-Powered Cloud ERP built specifically for retail jewellery showrooms, ateliers, and bullion merchants.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-light)', fontSize: '0.8rem' }}>
              <ShieldCheck size={16} color="var(--gold-primary)" />
              <span>100% BIS Hallmarking & HUID Ready</span>
            </div>
          </div>

          {/* ERP Modules */}
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: '#fff', fontWeight: 300, marginBottom: '18px', letterSpacing: '0.04em' }}>
              ERP Modules
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <li><a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>Live Karat Valuation</a></li>
              <li><a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>RFID Smart Tray Audit</a></li>
              <li><a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>BIS Hallmark POS Billing</a></li>
              <li><a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>Swarna Nidhi Gold Schemes</a></li>
              <li><a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>Girvi & Pawn Management</a></li>
              <li><a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>Karigar Jobwork & Melting</a></li>
            </ul>
          </div>

          {/* Ateliers & Chains */}
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: '#fff', fontWeight: 300, marginBottom: '18px', letterSpacing: '0.04em' }}>
              Solutions
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <li>Single Boutique Ateliers</li>
              <li>Multi-City Showroom Chains</li>
              <li>Wholesale Bullion Traders</li>
              <li>Custom Bridal Studios</li>
              <li>Hardware RFID Readers</li>
              <li>Cloud Barcode Printers</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: '#fff', fontWeight: 300, marginBottom: '18px', letterSpacing: '0.04em' }}>
              Showroom Support
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={15} color="var(--gold-primary)" />
                <span>+91 1800-MOUAL-ERP (Toll Free)</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={15} color="var(--gold-primary)" />
                <span>concierge@moual.in</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MapPin size={15} color="var(--gold-primary)" />
                <span>BKC Financial Center, Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.8rem',
            color: 'rgba(255, 255, 255, 0.4)',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            © {new Date().getFullYear()} Moual Jewellery ERP Systems Pvt Ltd. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security & Compliance</span>
            <span style={{ color: 'var(--gold-primary)' }}>Made with Precision for Indian Jewellers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
