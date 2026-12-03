'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function CinematicIntro({ onAnimationComplete }) {
  // Intro Phases:
  // 1: 'phase1_text' -> Solid black screen, two-line modern clean thin capital text
  // 2: 'phase2_video' -> Video plays in background, left & right side bullets fade in & out
  // 3: 'phase3_meet_moual' -> Video pauses on end frame, center of ring shows "MEET MOUAL"
  const [phase, setPhase] = useState('phase1_text');
  const [phase1Visible, setPhase1Visible] = useState(false);
  const [meetMoualVisible, setMeetMoualVisible] = useState(false);

  // Individual bullet state booleans (no frequent timeupdate re-renders)
  const [showFast, setShowFast] = useState(false);
  const [showSecure, setShowSecure] = useState(false);
  const [showEasyToUse, setShowEasyToUse] = useState(false);
  const [showAiPowered, setShowAiPowered] = useState(false);

  const videoRef = useRef(null);
  const timerRef = useRef([]);

  const clearAllTimers = () => {
    timerRef.current.forEach(t => clearTimeout(t));
    timerRef.current = [];
  };

  const handleScrollToLanding = () => {
    onAnimationComplete?.();
    const storyline = document.getElementById('storyline') || document.getElementById('landing');
    if (storyline) {
      storyline.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    clearAllTimers();
    
    // Pause scrolling while the intro plays
    document.body.style.overflow = 'hidden';

    // --- PHASE 1: BLACK SCREEN & TWO-LINE TEXT ---
    // Smoothly fade in two-line text after 150ms
    const t1 = setTimeout(() => {
      setPhase1Visible(true);
    }, 150);

    // Fade out two-line text at 2.4s
    const t2 = setTimeout(() => {
      setPhase1Visible(false);
    }, 2400);

    // --- PHASE 2: START RING VIDEO ---
    const t3 = setTimeout(() => {
      setPhase('phase2_video');
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(e => console.warn('Video auto-play blocked:', e));
      }
    }, 2950);

    // --- BULLETS CHOREOGRAPHY DURING VIDEO (starts at t=2950ms) ---
    // FAST: appears at +600ms (3550ms), fades out at +3800ms (6750ms)
    const tFastOn = setTimeout(() => setShowFast(true), 3550);
    const tFastOff = setTimeout(() => setShowFast(false), 6750);

    // SECURE: appears at +2000ms (4950ms), fades out at +5600ms (8550ms)
    const tSecureOn = setTimeout(() => setShowSecure(true), 4950);
    const tSecureOff = setTimeout(() => setShowSecure(false), 8550);

    // EASY TO USE: appears at +4000ms (6950ms), fades out at +7800ms (10750ms)
    const tEasyOn = setTimeout(() => setShowEasyToUse(true), 6950);
    const tEasyOff = setTimeout(() => setShowEasyToUse(false), 10750);

    // AI-POWERED: appears at +5800ms (8750ms), fades out at +8800ms (11750ms)
    const tAiOn = setTimeout(() => setShowAiPowered(true), 8750);
    const tAiOff = setTimeout(() => setShowAiPowered(false), 11750);

    // --- PHASE 3: PAUSE VIDEO AT END & REVEAL MEET MOUAL ---
    // Video is ~10s long; pause at 9.6s of video time (2950 + 9600 = 12550ms)
    const tMeetMoual = setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      setPhase('phase3_meet_moual');
      setTimeout(() => {
        setMeetMoualVisible(true);
        document.body.style.overflow = 'auto'; // Enable scrolling once animation is done
        onAnimationComplete?.();
      }, 150);
    }, 12550);

    timerRef.current = [
      t1, t2, t3,
      tFastOn, tFastOff,
      tSecureOn, tSecureOff,
      tEasyOn, tEasyOff,
      tAiOn, tAiOff,
      tMeetMoual
    ];

    return () => {
      clearAllTimers();
      document.body.style.overflow = 'auto'; // Ensure scroll is restored on unmount
    };
  }, []);

  // Removed aggressive scroll-jacking so user can scroll down naturally and control the ring pop-out animation speed.

  const handleVideoEnded = () => {
    if (phase !== 'phase3_meet_moual') {
      if (videoRef.current) videoRef.current.pause();
      setPhase('phase3_meet_moual');
      setTimeout(() => {
        setMeetMoualVisible(true);
        document.body.style.overflow = 'auto'; // Enable scroll if video ends early
        onAnimationComplete?.();
      }, 150);
    }
  };

  const [scrolledAway, setScrolledAway] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Once scrolled past 10px, mark as scrolled away
      setScrolledAway(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Check initial state
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="intro"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        height: '100vh',
        backgroundColor: '#000000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* PHASE 1: TWO LINE INITIAL TEXT (WHOLE BLACK SCREEN, NO VIDEO) */}
      {phase === 'phase1_text' && (
        <div
          style={{
            position: 'relative',
            zIndex: 110,
            textAlign: 'center',
            maxWidth: '960px',
            padding: '0 28px',
            opacity: phase1Visible && !scrolledAway ? 1 : 0,
            transform: phase1Visible ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.95rem, 1.8vw, 1.3rem)',
              fontWeight: 300,
              letterSpacing: '0.35em',
              color: 'rgba(212, 168, 83, 0.95)',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            INTRODUCING TO
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.6rem, 3.8vw, 2.8rem)',
              fontWeight: 300,
              letterSpacing: '0.22em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
              lineHeight: 1.35,
              margin: 0,
            }}
          >
            INDIA&apos;S FIRST AI-JEWELLERY ERP SOFTWARE
          </h1>
        </div>
      )}

      {/* 
        RESPONSIVE 16:9 WRAPPER:
        This wrapper locks the video AND the text to the EXACT SAME coordinates on ALL screen sizes.
        Whether on a 13-inch laptop, 4K monitor, or ultrawide screen, the text center will NEVER drift
        away from the ring center!
      */}
      <div
        className="responsive-ring-stage"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(100vw, calc(100vh * 16 / 9))',
          height: 'min(100vh, calc(100vw * 9 / 16))',
          aspectRatio: '16/9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        {/* Background Video Element - 100% matched to the 16:9 container, hardware accelerated */}
        <video
          ref={videoRef}
          src="/assets/Ring.mp4"
          muted
          playsInline
          preload="auto"
          onEnded={handleVideoEnded}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            opacity: phase !== 'phase1_text' && !scrolledAway ? 1 : 0, // Fade out video instantly on scroll
            transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            pointerEvents: 'none',
            transform: 'translateZ(0)',
            willChange: 'opacity',
          }}
        />

        {/* 
          Hardware-accelerated radial vignette overlay:
          Smoothly feathers video edges to #000000 with ZERO video-decoding frame drops!
        */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(ellipse 65% 60% at 50% 50%, transparent 35%, rgba(0, 0, 0, 0.75) 62%, #000000 88%)',
            opacity: phase !== 'phase1_text' && !scrolledAway ? 1 : 0, // Fade out overlay instantly on scroll
            transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            transform: 'translateZ(0)',
          }}
        />

        {/* 
          ========================================================================================
          🎯 PHASE 3: CENTER OF THE RING SHOWS "MEET MOUAL"
          LOCKED TO THE 16:9 RING COORDINATES & AUTO-SCALED VIA vmin/calc.
          
          👉 YOUR ADJUSTED COORDINATES PRESERVED:
             - 'top': '55%'
             - 'left': '51%'
          ========================================================================================
        */}
        {phase === 'phase3_meet_moual' && (
          <div
            style={{
              position: 'absolute',
              top: '55%',                               // <-- YOUR ADJUSTED VERTICAL POSITION
              left: '51%',                              // <-- YOUR ADJUSTED HORIZONTAL POSITION
              transform: 'translate(-50%, -50%)',       // Keeps it centered on the coordinate
              zIndex: 115,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              // Proportional responsive width that scales with the ring size on ANY monitor
              width: 'max-content',
              maxWidth: '95%',
              opacity: meetMoualVisible ? 1 : 0,
              transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
              pointerEvents: 'auto',
            }}
          >
            {/* Title: Scales with screen size to always fit inside the ring */}
            <h2
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(2rem, 2.1vmin, 1.55rem)',
                fontWeight: 300,
                letterSpacing: '0.24em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
                margin: 0,
                textShadow: '0 0 20px rgba(255, 255, 255, 0.4)',
                whiteSpace: 'nowrap',
              }}
            >
              MEET MOUAL
            </h2>

            {/* Subtitle in one single line */}
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.55rem, 0.95vmin, 0.72rem)',
                fontWeight: 300,
                letterSpacing: '0.14em',
                color: 'var(--gold-light)',
                textTransform: 'uppercase',
                margin: 'clamp(6px, 1.2vmin, 10px) 0 0',
                opacity: 0.85,
                lineHeight: 1.4,
                whiteSpace: 'nowrap',
              }}
            >
              NEW ERA IN RETAIL-JEWELLERY MANAGEMENT
            </p>
          </div>
        )}
      </div>

      {/* 
        ========================================================================================
        BOTTOM OF SCREEN: "SCROLL DOWN TO KNOW MORE"
        Hover / Click / Wheel Scroll cue at the very bottom edge of the viewport
        ========================================================================================
      */}
      {phase === 'phase3_meet_moual' && (
        <div
          onClick={handleScrollToLanding}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleScrollToLanding(); }}
          style={{
            position: 'absolute',
            bottom: 'clamp(20px, 4vh, 38px)',
            left: '50%',
            transform: `translateX(-50%) translateY(${meetMoualVisible ? '0' : '15px'})`,
            opacity: (meetMoualVisible && !scrolledAway) ? 1 : 0,
            pointerEvents: (meetMoualVisible && !scrolledAway) ? 'auto' : 'none',
            zIndex: 130,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer',
            padding: '10px 24px',
            borderRadius: '30px',
            userSelect: 'none',
            background: 'transparent',
            pointerEvents: 'auto',
          }}
          className="scroll-know-more-btn"
        >
          {/* Subtle animated mouse/scroll pill */}
          <div
            style={{
              width: '20px',
              height: '32px',
              borderRadius: '12px',
              border: '1.5px solid rgba(212, 168, 83, 0.65)',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '6px',
              backdropFilter: 'blur(8px)',
              background: 'rgba(212, 168, 83, 0.05)',
              transition: 'all 0.3s ease',
            }}
            className="scroll-mouse-icon"
          >
            <div
              style={{
                width: '3px',
                height: '6px',
                borderRadius: '2px',
                background: 'var(--gold-primary)',
                animation: 'scrollBob 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite',
              }}
            />
          </div>

          {/* Text: SCROLL DOWN TO KNOW MORE */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.68rem, 1.1vw, 0.78rem)',
              fontWeight: 300,
              letterSpacing: '0.24em',
              color: 'rgba(255, 255, 255, 0.85)',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
            }}
            className="scroll-text"
          >
            <span>SCROLL DOWN TO KNOW MORE</span>
          </div>

          {/* Animated subtle chevron pointing down */}
          <ChevronDown
            size={16}
            style={{
              color: 'var(--gold-primary)',
              opacity: 0.85,
              animation: 'chevronPulse 1.6s ease-in-out infinite',
              marginTop: '-2px',
            }}
          />
        </div>
      )}

      {/* PHASE 2: LEFT SIDE BULLETS (FAST, EASY TO USE) */}
      {(phase === 'phase2_video' || phase === 'phase3_meet_moual') && (
        <div
          className="side-bullets-left"
          style={{
            position: 'absolute',
            left: 'clamp(16px, 4vw, 80px)',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(24px, 4.5vh, 40px)',
            zIndex: 105,
            maxWidth: 'clamp(200px, 22vw, 340px)',
            pointerEvents: 'none',
          }}
        >
          {/* Bullet 1: FAST */}
          <div
            style={{
              opacity: showFast ? 1 : 0,
              transform: showFast ? 'translate3d(0, 0, 0)' : 'translate3d(-20px, 0, 0)',
              transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              willChange: 'opacity, transform',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span 
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'var(--gold-primary)',
                  boxShadow: '0 0 10px var(--gold-primary)',
                  display: 'inline-block',
                  flexShrink: 0,
                }} 
              />
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(1rem, 1.8vw, 1.45rem)',
                  fontWeight: 300,
                  letterSpacing: '0.28em',
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                FAST
              </span>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.68rem, 1vw, 0.75rem)',
                fontWeight: 300,
                letterSpacing: '0.16em',
                color: 'rgba(255, 255, 255, 0.65)',
                textTransform: 'uppercase',
                paddingLeft: '16px',
                lineHeight: 1.55,
                margin: 0,
              }}
            >
              SUB-SECOND RFID TRAY AUDITS & REAL-TIME BULLION FEED
            </p>
          </div>

          {/* Bullet 2: EASY TO USE */}
          <div
            style={{
              opacity: showEasyToUse ? 1 : 0,
              transform: showEasyToUse ? 'translate3d(0, 0, 0)' : 'translate3d(-20px, 0, 0)',
              transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              willChange: 'opacity, transform',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span 
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'var(--gold-primary)',
                  boxShadow: '0 0 10px var(--gold-primary)',
                  display: 'inline-block',
                  flexShrink: 0,
                }} 
              />
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(1rem, 1.8vw, 1.45rem)',
                  fontWeight: 300,
                  letterSpacing: '0.28em',
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                EASY TO USE
              </span>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.68rem, 1vw, 0.75rem)',
                fontWeight: 300,
                letterSpacing: '0.16em',
                color: 'rgba(255, 255, 255, 0.65)',
                textTransform: 'uppercase',
                paddingLeft: '16px',
                lineHeight: 1.55,
                margin: 0,
              }}
            >
              INTUITIVE SINGLE-CLICK POS FOR INDIAN JEWELLERY ATELIERS
            </p>
          </div>
        </div>
      )}

      {/* PHASE 2: RIGHT SIDE BULLETS (SECURE, AI-POWERED) */}
      {(phase === 'phase2_video' || phase === 'phase3_meet_moual') && (
        <div
          className="side-bullets-right"
          style={{
            position: 'absolute',
            right: 'clamp(16px, 4vw, 80px)',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(24px, 4.5vh, 40px)',
            zIndex: 105,
            maxWidth: 'clamp(200px, 22vw, 340px)',
            textAlign: 'right',
            pointerEvents: 'none',
          }}
        >
          {/* Bullet 3: SECURE */}
          <div
            style={{
              opacity: showSecure ? 1 : 0,
              transform: showSecure ? 'translate3d(0, 0, 0)' : 'translate3d(20px, 0, 0)',
              transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              willChange: 'opacity, transform',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px', marginBottom: '8px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(1rem, 1.8vw, 1.45rem)',
                  fontWeight: 300,
                  letterSpacing: '0.28em',
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                SECURE
              </span>
              <span 
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'var(--gold-primary)',
                  boxShadow: '0 0 10px var(--gold-primary)',
                  display: 'inline-block',
                  flexShrink: 0,
                }} 
              />
            </div>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.68rem, 1vw, 0.75rem)',
                fontWeight: 300,
                letterSpacing: '0.16em',
                color: 'rgba(255, 255, 255, 0.65)',
                textTransform: 'uppercase',
                paddingRight: '16px',
                lineHeight: 1.55,
                margin: 0,
              }}
            >
              BANK-GRADE MULTI-STORE VAULT PURITY & AUDIT ENCRYPTION
            </p>
          </div>

          {/* Bullet 4: AI-POWERED */}
          <div
            style={{
              opacity: showAiPowered ? 1 : 0,
              transform: showAiPowered ? 'translate3d(0, 0, 0)' : 'translate3d(20px, 0, 0)',
              transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              willChange: 'opacity, transform',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px', marginBottom: '8px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(1rem, 1.8vw, 1.45rem)',
                  fontWeight: 300,
                  letterSpacing: '0.28em',
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                AI-POWERED
              </span>
              <span 
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'var(--gold-primary)',
                  boxShadow: '0 0 10px var(--gold-primary)',
                  display: 'inline-block',
                  flexShrink: 0,
                }} 
              />
            </div>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.68rem, 1vw, 0.75rem)',
                fontWeight: 300,
                letterSpacing: '0.16em',
                color: 'rgba(255, 255, 255, 0.65)',
                textTransform: 'uppercase',
                paddingRight: '16px',
                lineHeight: 1.55,
                margin: 0,
              }}
            >
              AUTONOMOUS BIS HALLMARK, KARAT & GST BILLING SYNC
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes scrollBob {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          50% {
            transform: translateY(8px);
            opacity: 0.3;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes chevronPulse {
          0%, 100% {
            transform: translateY(0);
            opacity: 0.55;
          }
          50% {
            transform: translateY(5px);
            opacity: 1;
          }
        }
        :global(.scroll-know-more-btn) {
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        :global(.scroll-know-more-btn:hover) {
          transform: translateX(-50%) translateY(-3px) !important;
        }
        :global(.scroll-know-more-btn:hover .scroll-mouse-icon) {
          border-color: var(--gold-light) !important;
          background: rgba(212, 168, 83, 0.15) !important;
          box-shadow: 0 0 20px rgba(212, 168, 83, 0.4) !important;
        }
        :global(.scroll-know-more-btn:hover .scroll-text) {
          color: #FFFFFF !important;
          letter-spacing: 0.28em !important;
          text-shadow: 0 0 12px rgba(212, 168, 83, 0.6) !important;
        }
        @media (max-width: 900px) {
          .side-bullets-left,
          .side-bullets-right {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
