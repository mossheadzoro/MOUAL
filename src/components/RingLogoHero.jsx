'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Layers, BarChart3, CheckCircle2 } from 'lucide-react';

export default function RingLogoHero({ onExploreClick }) {
  // Animation Phase: 'cushion_far' -> 'zooming_in' -> 'logo_formed' -> 'shifted_right'
  const [phase, setPhase] = useState('cushion_far');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Stage 1: Ring far at center on cushion
    const t1 = setTimeout(() => {
      setPhase('zooming_in');
    }, 600);

    // Stage 2: Zoom reaches climax, forms "MOUAL" with Ring as "O"
    const t2 = setTimeout(() => {
      setPhase('logo_formed');
    }, 2800);

    // Stage 3: MOUAL with Ring O smoothly moves to right side, description appears below
    const t3 = setTimeout(() => {
      setPhase('shifted_right');
    }, 4600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleReplay = () => {
    setPhase('cushion_far');
    setTimeout(() => setPhase('zooming_in'), 300);
    setTimeout(() => setPhase('logo_formed'), 2400);
    setTimeout(() => setPhase('shifted_right'), 4200);
  };

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20;
    const y = (clientY / innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  const isShiftedRight = phase === 'shifted_right';
  const isLogoVisible = phase === 'logo_formed' || phase === 'shifted_right';
  const isZoomed = phase === 'zooming_in' || isLogoVisible;

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 60px',
        overflow: 'hidden',
        perspective: '1200px',
      }}
    >
      {/* Background ambient lighting */}
      <div 
        style={{
          position: 'absolute',
          top: '20%',
          right: isShiftedRight ? '10%' : '50%',
          transform: 'translate(50%, -20%)',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 168, 83, 0.12) 0%, rgba(140, 103, 33, 0.04) 50%, transparent 70%)',
          filter: 'blur(70px)',
          transition: 'all 1.6s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none'
        }}
      />

      {/* Cushion Ring Visual (ring3.webp) shown in cushion_far phase */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${phase === 'cushion_far' ? 0.45 : isZoomed ? 1.6 : 0.45}) translateY(${phase === 'cushion_far' ? '20px' : '0px'})`,
          opacity: phase === 'cushion_far' ? 1 : 0,
          transition: 'transform 2.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.2s ease',
          pointerEvents: 'none',
          zIndex: 10,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'inline-block',
            borderRadius: '24px',
            boxShadow: '0 20px 70px rgba(0, 0, 0, 0.9), 0 0 40px rgba(212, 168, 83, 0.3)',
            overflow: 'hidden',
          }}
        >
          <img
            src="/assets/ring3.webp"
            alt="Golden Ring on Cushion"
            style={{
              width: '320px',
              height: '320px',
              objectFit: 'cover',
              display: 'block',
              filter: 'brightness(1.05) contrast(1.1)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              boxShadow: 'inset 0 0 35px rgba(0, 0, 0, 0.7)',
              borderRadius: '24px',
            }}
          />
        </div>
        <p style={{ marginTop: '16px', color: 'var(--gold-light)', fontSize: '0.85rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          Jewellery Craftsmanship Reimagined
        </p>
      </div>

      {/* Main Content Layout Container */}
      <div
        style={{
          maxWidth: '1380px',
          width: '100%',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: isShiftedRight ? '1fr 1.25fr' : '1fr',
          gap: '60px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 20,
          transition: 'all 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Left Column: Placeholder/Intro when shifted, or empty space where traveler starts */}
        {isShiftedRight && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              animation: 'fadeInLeft 1s ease forwards',
            }}
          >
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                borderRadius: '30px',
                background: 'rgba(212, 168, 83, 0.08)',
                border: '1px solid rgba(212, 168, 83, 0.3)',
                color: 'var(--gold-light)',
                fontSize: '0.78rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                width: 'fit-content',
              }}
            >
              <Sparkles size={14} color="var(--gold-primary)" />
              <span>Next-Generation Jewellery Management</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)',
                lineHeight: 1.18,
                color: '#fff',
                fontWeight: 300,
              }}
            >
              The Operating System for <span className="gold-text-gradient">India&apos;s Finest</span> Jewellery Showrooms.
            </h2>

            <p
              style={{
                fontSize: '1.08rem',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                maxWidth: '520px',
              }}
            >
              Moual integrates pure metallurgy precision, real-time MCX bullion feeds, RFID safe-room tracking, and autonomous GST & BIS hallmark billing into one seamless cloud console.
            </p>

            {/* Quick Metrics Bar */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px',
                marginTop: '10px',
              }}
            >
              <div className="glass-panel" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: 300, color: 'var(--gold-light)' }}>3 Sec</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>RFID Tray Audit</div>
              </div>
              <div className="glass-panel" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: 300, color: 'var(--gold-light)' }}>99.99%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Vault Purity Sync</div>
              </div>
              <div className="glass-panel" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: 300, color: 'var(--gold-light)' }}>100%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>BIS Hallmark Auto</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '12px', flexWrap: 'wrap' }}>
              <a href="#features" className="btn-gold-primary">
                <span>Discover Features Below</span>
                <ArrowRight size={16} />
              </a>
              <button 
                onClick={handleReplay} 
                className="btn-luxury-outline"
                style={{ fontSize: '0.88rem' }}
              >
                Replay Ring Sequence
              </button>
            </div>
          </div>
        )}

        {/* Right / Center Brand Entity: "M [RING / O] U A L" and Description */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: isShiftedRight ? 'flex-start' : 'center',
            justifyContent: 'center',
            textAlign: isShiftedRight ? 'left' : 'center',
            transform: isShiftedRight 
              ? 'translateX(0)' 
              : `translate(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px)`,
            transition: 'all 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
            width: '100%',
          }}
        >
          {/* THE "MOUAL" Word Logo with the Golden RING as the "O" */}
          <div
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              userSelect: 'none',
              marginBottom: isShiftedRight ? '24px' : '30px',
            }}
          >
            {/* Letter M */}
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: isShiftedRight ? 'clamp(3.8rem, 6.5vw, 6.2rem)' : 'clamp(4.5rem, 9vw, 8.5rem)',
                fontWeight: 300,
                letterSpacing: '0.04em',
                background: 'var(--gold-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                opacity: isLogoVisible ? 1 : 0,
                transform: isLogoVisible ? 'translateX(0)' : 'translateX(-60px)',
                transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
                filter: 'drop-shadow(0 0 25px rgba(212, 168, 83, 0.35))',
                lineHeight: 1,
              }}
            >
              M
            </span>

            {/* The Golden RING acting as the "O" */}
            <div
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: isShiftedRight ? 'clamp(70px, 9vw, 110px)' : 'clamp(95px, 13vw, 160px)',
                height: isShiftedRight ? 'clamp(70px, 9vw, 110px)' : 'clamp(95px, 13vw, 160px)',
                margin: '0 4px',
                transform: `
                  scale(${phase === 'cushion_far' ? 0.2 : phase === 'zooming_in' ? 1.35 : 1}) 
                  rotateY(${mousePos.x * 1.5}deg) 
                  rotateX(${-mousePos.y * 1.5}deg)
                `,
                transition: 'all 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
                zIndex: 30,
              }}
            >
              {/* Ring ambient glow halo */}
              <div 
                style={{
                  position: 'absolute',
                  inset: '-20%',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(234, 196, 114, 0.5) 0%, rgba(212, 168, 83, 0.15) 50%, transparent 70%)',
                  filter: 'blur(16px)',
                  animation: 'pulseHalo 3s infinite alternate',
                  pointerEvents: 'none'
                }}
              />

              {/* The high-resolution textured 3D Ring */}
              <img
                src="/assets/RING 2.webp"
                alt="Golden Ring forming O in Moual"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 15px 30px rgba(0, 0, 0, 0.8)) drop-shadow(0 0 25px rgba(212, 168, 83, 0.55)) brightness(1.15)',
                  transform: 'rotate(-12deg)',
                  animation: 'subtleFloat 4s ease-in-out infinite',
                }}
              />
            </div>

            {/* Letters U A L */}
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: isShiftedRight ? 'clamp(3.8rem, 6.5vw, 6.2rem)' : 'clamp(4.5rem, 9vw, 8.5rem)',
                fontWeight: 300,
                letterSpacing: '0.04em',
                background: 'var(--gold-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                opacity: isLogoVisible ? 1 : 0,
                transform: isLogoVisible ? 'translateX(0)' : 'translateX(60px)',
                transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
                filter: 'drop-shadow(0 0 25px rgba(212, 168, 83, 0.35))',
                lineHeight: 1,
              }}
            >
              UAL
            </span>
          </div>

          {/* Description that appears below the MOUAL word as it moves to right side */}
          <div
            style={{
              opacity: isShiftedRight ? 1 : 0,
              transform: isShiftedRight ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
              maxWidth: '680px',
            }}
          >
            <div 
              style={{
                fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                fontWeight: 300,
                color: 'var(--gold-light)',
                fontFamily: 'var(--font-serif)',
                marginBottom: '14px',
                letterSpacing: '0.02em',
              }}
            >
              India&apos;s First AI-Powered Cloud ERP Built Exclusively for Retail Jewellery Chains & Ateliers.
            </div>

            <p
              style={{
                fontSize: '1rem',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                marginBottom: '26px',
              }}
            >
              Moual streamlines bullion accounting, dynamic purity adjustments, customer gold savings schemes (Chits & Girvi), and real-time multi-showroom vaults. Eliminate inventory shrinkage, calculate complex making charges in milliseconds, and delight VIP patrons.
            </p>

            {/* Feature Badges Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '12px',
                marginBottom: '30px',
              }}
            >
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  background: 'rgba(255, 255, 255, 0.03)', 
                  padding: '10px 14px', 
                  borderRadius: '10px', 
                  border: '1px solid rgba(212, 168, 83, 0.2)' 
                }}
              >
                <CheckCircle2 size={16} color="var(--gold-primary)" />
                <span style={{ fontSize: '0.85rem', color: '#fff' }}>24K/22K/18K Auto-Hedging</span>
              </div>
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  background: 'rgba(255, 255, 255, 0.03)', 
                  padding: '10px 14px', 
                  borderRadius: '10px', 
                  border: '1px solid rgba(212, 168, 83, 0.2)' 
                }}
              >
                <CheckCircle2 size={16} color="var(--gold-primary)" />
                <span style={{ fontSize: '0.85rem', color: '#fff' }}>Instant RFID Safe Audit</span>
              </div>
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  background: 'rgba(255, 255, 255, 0.03)', 
                  padding: '10px 14px', 
                  borderRadius: '10px', 
                  border: '1px solid rgba(212, 168, 83, 0.2)' 
                }}
              >
                <CheckCircle2 size={16} color="var(--gold-primary)" />
                <span style={{ fontSize: '0.85rem', color: '#fff' }}>BIS Hallmark & HSN POS</span>
              </div>
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  background: 'rgba(255, 255, 255, 0.03)', 
                  padding: '10px 14px', 
                  borderRadius: '10px', 
                  border: '1px solid rgba(212, 168, 83, 0.2)' 
                }}
              >
                <CheckCircle2 size={16} color="var(--gold-primary)" />
                <span style={{ fontSize: '0.85rem', color: '#fff' }}>Gold Scheme & Girvi CRM</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#book-demo" className="btn-gold-primary">
                <span>Book Live Showroom Demo</span>
                <Sparkles size={16} />
              </a>
              <a href="#interactive-demo" className="btn-luxury-outline">
                <span>Try Live Karat & Billing Demo</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}
