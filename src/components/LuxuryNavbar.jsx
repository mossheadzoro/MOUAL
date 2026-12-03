'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function LuxuryNavbar({ isVisible = true, onOpenDemo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#intro' },
    { label: 'BOOK', href: '#book' },
    { label: 'BUY', href: '#buy' },
    { label: 'REVIEW', href: '#review' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 90,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(-24px)',
        pointerEvents: isVisible ? 'auto' : 'none',
        transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s ease, border-color 0.4s ease',
        backgroundColor: scrolled ? 'rgba(5, 5, 7, 0.78)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(212, 168, 83, 0.18)' : '1px solid transparent',
      }}
    >
      <nav
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: scrolled ? '14px 32px' : '22px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'padding 0.3s ease',
        }}
      >
        {/* Brand Logo: MOUAL */}
        <a
          href="#intro"
          style={{
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.45rem',
              fontWeight: 300,
              letterSpacing: '0.22em',
              background: 'var(--gold-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textTransform: 'uppercase',
              userSelect: 'none',
            }}
          >
            MOUAL
          </div>
        </a>

        {/* Center Nav Links: HOME, BOOK, BUY, REVIEW, FAQ */}
        <div
          className="desktop-nav-center"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '36px',
          }}
        >
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                if (item.label === 'BOOK' && onOpenDemo) {
                  e.preventDefault();
                  onOpenDemo();
                }
              }}
              className="luxury-nav-link"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.78rem',
                fontWeight: 300,
                letterSpacing: '0.22em',
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                textTransform: 'uppercase',
                transition: 'all 0.25s ease',
                position: 'relative',
                padding: '4px 0',
                cursor: 'pointer',
              }}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Section Beside: Space, then SIGNUP & LOGIN */}
        <div
          className="desktop-nav-right"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            marginLeft: '40px', // Space separating the nav links from the auth actions
          }}
        >
          {/* SIGNUP Link */}
          <a
            href="#signup"
            className="auth-link-signup"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.78rem',
              fontWeight: 300,
              letterSpacing: '0.22em',
              color: '#FFFFFF',
              textDecoration: 'none',
              textTransform: 'uppercase',
              transition: 'all 0.25s ease',
              padding: '6px 12px',
            }}
          >
            SIGNUP
          </a>

          {/* LOGIN Button */}
          <a
            href="#login"
            className="auth-btn-login"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              fontWeight: 300,
              letterSpacing: '0.2em',
              color: 'var(--gold-light)',
              textDecoration: 'none',
              textTransform: 'uppercase',
              padding: '8px 24px',
              borderRadius: '24px',
              border: '1px solid rgba(212, 168, 83, 0.5)',
              background: 'rgba(212, 168, 83, 0.08)',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.25s ease',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
            }}
          >
            LOGIN
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(prev => !prev)}
          aria-label="Toggle Navigation Menu"
          style={{
            display: 'none',
            background: 'transparent',
            border: 'none',
            color: 'var(--gold-primary)',
            cursor: 'pointer',
            padding: '6px',
          }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="mobile-drawer"
          style={{
            background: 'rgba(5, 5, 7, 0.96)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(212, 168, 83, 0.2)',
            padding: '24px 32px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (item.label === 'BOOK' && onOpenDemo) {
                  e.preventDefault();
                  onOpenDemo();
                }
              }}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.85rem',
                letterSpacing: '0.2em',
                color: 'rgba(255, 255, 255, 0.85)',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              {item.label}
            </a>
          ))}
          <div style={{ height: '1px', background: 'rgba(212, 168, 83, 0.15)', margin: '8px 0' }} />
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <a
              href="#signup"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8rem',
                letterSpacing: '0.2em',
                color: '#FFFFFF',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              SIGNUP
            </a>
            <a
              href="#login"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8rem',
                letterSpacing: '0.2em',
                color: 'var(--gold-light)',
                textDecoration: 'none',
                textTransform: 'uppercase',
                padding: '8px 20px',
                borderRadius: '20px',
                border: '1px solid var(--gold-primary)',
              }}
            >
              LOGIN
            </a>
          </div>
        </div>
      )}

      <style jsx>{`
        .luxury-nav-link:hover {
          color: var(--gold-light) !important;
          text-shadow: 0 0 10px rgba(212, 168, 83, 0.4);
        }
        .luxury-nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 1px;
          background: var(--gold-primary);
          transition: width 0.25s ease;
        }
        .luxury-nav-link:hover::after {
          width: 100%;
        }
        .auth-link-signup:hover {
          color: var(--gold-light) !important;
        }
        .auth-btn-login:hover {
          background: var(--gold-primary) !important;
          color: #000000 !important;
          box-shadow: 0 0 20px rgba(212, 168, 83, 0.5) !important;
          border-color: var(--gold-primary) !important;
        }
        @media (max-width: 860px) {
          .desktop-nav-center,
          .desktop-nav-right {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
