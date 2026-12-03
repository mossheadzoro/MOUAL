'use client';

import React, { useState, useEffect, useRef } from 'react';
import CinematicIntro from '@/components/CinematicIntro';
import RingNavigatorStoryline from '@/components/RingNavigatorStoryline';
import LuxuryNavbar from '@/components/LuxuryNavbar';
import InteractiveFeatures from '@/components/InteractiveFeatures';
import BookDemoModal from '@/components/BookDemoModal';

export default function Home() {
  const [navbarVisible, setNavbarVisible] = useState(false);
  const [landingProgress, setLandingProgress] = useState(0);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const landingRef = useRef(null);

  // When user scrolls down towards the landing page, make sure navbar is visible
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 60) {
            setNavbarVisible(true);
          }
          
          if (landingRef.current) {
            const rect = landingRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const scrollDistance = rect.height - windowHeight;
            
            if (rect.top <= 0 && rect.bottom >= 0) {
              const p = Math.max(0, Math.min(1, Math.abs(rect.top) / scrollDistance));
              setLandingProgress(prev => (Math.abs(prev - p) > 0.002 ? p : prev));
            } else if (rect.top > 0) {
              setLandingProgress(prev => (prev !== 0 ? 0 : prev));
            } else if (rect.bottom < 0) {
              setLandingProgress(prev => (prev !== 1 ? 1 : prev));
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAnimationComplete = () => {
    setNavbarVisible(true);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main id="top" style={{ minHeight: '100vh', position: 'relative', background: '#050507', color: '#ECEBE8' }}>
      {/* 
        TRANSPARENT LUXURY NAVBAR:
        Fades in after the intro animation on top completes, or when the user scrolls down.
        Contains: HOME, BOOK, BUY, REVIEW, FAQ, and beside after a space SIGNUP & LOGIN.
      */}
      <LuxuryNavbar isVisible={navbarVisible} onOpenDemo={() => setIsDemoModalOpen(true)} />

      {/* 
        SCREEN 1: CINEMATIC INTRO SEQUENCE
        100vh height inside the scrollable document. The browser scrollbar remains active,
        allowing natural downward scrolling to the landing page.
      */}
      <CinematicIntro onAnimationComplete={handleAnimationComplete} />

      {/* 
        SCREEN 2: RING NAVIGATOR GUIDE & 4-STEP S-CURVE FEATURE STORYLINE
        The background-free ring drops down from the big ring, navigates through a 4-step
        rectangular S-curve with rotational acceleration, and presents 4 alternating feature cards.
      */}
      <RingNavigatorStoryline />

      {/* 
        SCREEN 3 & 4: THAT'S WHY WE BUILT MOUAL & EMPTY STOP PAGE
        250vh section allowing a smooth, scroll-based coin drop behind the text.
      */}
      <section
        id="landing"
        ref={landingRef}
        style={{
          height: '250vh', // 100vh for text, 150vh for empty stop/scroll space
          position: 'relative',
          background: 'radial-gradient(ellipse at 50% 0%, rgba(212, 168, 83, 0.05) 0%, transparent 40%), #050507',
          borderTop: '1px solid rgba(212, 168, 83, 0.12)',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* TEXT IN FRONT (Z-INDEX 10) */}
          <h1
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              fontWeight: 300,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              margin: '0',
              lineHeight: 1.2,
              zIndex: 10,
              textShadow: '0 15px 40px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.8)', // Deep shadow to show coin goes behind
              opacity: landingProgress < 0.6 ? 1 : 1 - (landingProgress - 0.6) * 2.5, // Fade out on empty page
              transform: `translateY(${-(landingProgress * 40)}px)`,
            }}
          >
            THAT'S WHY WE BUILT MOUAL
          </h1>

          {/* FALLING COIN BEHIND THE TEXT (Z-INDEX 1) */}
          <div
            style={{
              position: 'absolute',
              // 0 to 0.7: center. 0.7 to 1.0: move left to match InteractiveFeatures
              left: landingProgress <= 0.7 
                ? '50%' 
                : `calc(50% - (50% - max(17.5vw, calc(50vw - 455px))) * ${(landingProgress - 0.7) / 0.3})`,
              // 0 to 0.7: drop to center. 0.7 to 1.0: drop to 120vh to overlap next section
              top: landingProgress <= 0.7
                ? `${-30 + (landingProgress / 0.7) * 80}vh`
                : `${50 + ((landingProgress - 0.7) / 0.3) * 70}vh`,
              transform: `translate(-50%, -50%) rotate(${landingProgress * 720}deg)`,
              zIndex: 1,
              width: landingProgress <= 0.7 
                ? 'clamp(140px, 15vw, 200px)' 
                : `calc(clamp(140px, 15vw, 200px) * (1 - ${(landingProgress - 0.7) / 0.3}) + 80px * ${(landingProgress - 0.7) / 0.3})`,
              height: landingProgress <= 0.7 
                ? 'clamp(140px, 15vw, 200px)' 
                : `calc(clamp(140px, 15vw, 200px) * (1 - ${(landingProgress - 0.7) / 0.3}) + 80px * ${(landingProgress - 0.7) / 0.3})`,
              pointerEvents: 'none',
              filter: `drop-shadow(0 0 15px rgba(212, 168, 83, 0.5))`,
              opacity: landingProgress > 0 ? 1 : 0, // Hide until scroll starts, never fade out so it overlaps next section
              transition: 'none', // Removed transition so it scrubs smoothly with scroll
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: '6%',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(212, 168, 83, 0.55) 0%, rgba(140, 103, 33, 0.2) 55%, transparent 75%)',
                filter: 'blur(22px)',
                opacity: landingProgress <= 0.7 ? 0.9 : 0.9 * (1 - (landingProgress - 0.7) / 0.3), // Fade out the glow
              }}
            />
            <img
              src="/assets/ring_guide.png"
              alt="MOUAL Navigator Ring"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>
        </div>
      </section>
      
      {/* 
        SCREEN 5: INTERACTIVE FEATURES SCROLL
      */}
      <InteractiveFeatures onOpenDemo={() => setIsDemoModalOpen(true)} />

      {/* 
        BOOK A DEMO MODAL:
        Dispatches demo trial credentials from moualerp@gmail.com
      */}
      <BookDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </main>
  );
}
