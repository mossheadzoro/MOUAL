'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

const PROBLEMS = [
  {
    id: 1,
    tag: 'THE WAITING GAME',
    title: 'LOST IN THE SHOWROOM',
    subtitle: 'A CUSTOMER WAITING WHILE SALESMAN SEARCHES',
    description: 'Customer excitement fades into frustration as staff scramble to locate inventory.',
    metrics: [
      { label: 'Avg Time Wasted', value: '25 Mins' },
      { label: 'Walkout Risk', value: 'High' },
    ],
    side: 'left',
    canvasY: 108,
  },
  {
    id: 2,
    tag: 'MANUAL LEDGERS',
    title: 'THE STOCK NIGHTMARE',
    subtitle: 'OWNER CHECKING MULTIPLE REGISTERS',
    description: 'Endless manual tallying and constant mismatch fears leave no time for growth.',
    metrics: [
      { label: 'Reconciliation', value: 'Nightly' },
      { label: 'Discrepancies', value: 'Frequent' },
    ],
    side: 'right',
    canvasY: 225,
  },
  {
    id: 3,
    tag: 'DOCUMENTATION',
    title: 'THE MISSING INVOICE',
    subtitle: 'A PURCHASE BILL GETTING LOST',
    description: 'Lost paper bills lead to costly disputes over purity, charges, and original value.',
    metrics: [
      { label: 'Value Disputes', value: 'Costly' },
      { label: 'Reputation', value: 'At Risk' },
    ],
    side: 'left',
    canvasY: 342,
  },
  {
    id: 4,
    tag: 'CALCULATION ERRORS',
    title: 'MENTAL MATH RISKS',
    subtitle: 'STAFF MANUALLY CALCULATING GOLD PRICES',
    description: 'Manual calculation errors on complex invoices wipe out entire profit margins.',
    metrics: [
      { label: 'Margin Leakage', value: '1-3%' },
      { label: 'Human Error', value: 'Daily' },
    ],
    side: 'right',
    canvasY: 459,
  },
  {
    id: 5,
    tag: 'EXPANSION BLINDSPOT',
    title: 'THE MULTI-STORE CHAOS',
    subtitle: 'OWNER TRYING TO UNDERSTAND STOCK ACROSS BRANCHES',
    description: 'Zero real-time visibility and unaccounted transfers make expansion impossible.',
    metrics: [
      { label: 'Inter-branch Tracking', value: 'Delayed' },
      { label: 'Scalability', value: 'Stalled' },
    ],
    side: 'left',
    canvasY: 575,
  },
];

export default function RingNavigatorStoryline() {
  const sectionRef = useRef(null);

  // Only re-render React when the active milestone pill (0..4) actually changes.
  // All high-frequency scroll animations (ring, camera, cards, conclusion text)
  // are applied synchronously via direct DOM refs for zero-lag 1:1 scroll sync.
  const [activeStage, setActiveStage] = useState(0);
  const activeStageRef = useRef(0);

  const currentProgressRef = useRef(-1);
  const scrollSpeedRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const lastTimeRef = useRef(Date.now());
  const velocityRef = useRef(0);
  const animFrameRef = useRef(null);

  // Direct DOM refs for synchronous 1:1 scroll-driven updates (zero React lag)
  const stageRef = useRef(null);
  const ringWrapperRef = useRef(null);
  const ringGlowRef = useRef(null);
  const ringImgRef = useRef(null);
  const cameraCanvasRef = useRef(null);
  const cardRefs = useRef([]);
  const conclusionRef = useRef(null);
  const scrollHintRef = useRef(null);

  /**
   * Compute ring viewport position from progress — pure function, no React state.
   * Called from scroll handler and rAF loop via refs only.
   */
  const computeRingPosition = (prog) => {
    // When entering the section before progress starts (prog <= 0):
    // The ring stays at screen center (50vw, 50vh) matching CinematicIntro end position
    if (prog <= 0) {
      return {
        x: 50,
        y: 50,
        scale: 1.0,
        tiltY: 0,
        opacity: Math.max(0, Math.min(1, 1 + prog * 2)),
      };
    }

    const waypoints = [
      { p: 0.00, x: 50, y: 50 }, // Entrance: center of screen (seamless handoff)
      { p: 0.08, x: 74, y: 50 }, // Problem 1: card on left, ring on right
      { p: 0.16, x: 50, y: 49 }, // Wave 1->2: ring passes through center
      { p: 0.24, x: 26, y: 50 }, // Problem 2: card on right, ring on left
      { p: 0.32, x: 50, y: 51 }, // Wave 2->3: ring passes through center
      { p: 0.40, x: 74, y: 50 }, // Problem 3: card on left, ring on right
      { p: 0.48, x: 50, y: 49 }, // Wave 3->4: ring passes through center
      { p: 0.56, x: 26, y: 50 }, // Problem 4: card on right, ring on left
      { p: 0.64, x: 50, y: 51 }, // Wave 4->5: ring passes through center
      { p: 0.72, x: 74, y: 50 }, // Problem 5: card on left, ring on right
      { p: 0.82, x: 50, y: 50 }, // Conclusion begins: returns to center
      { p: 0.93, x: 50, y: 50 }, // Conclusion text: centered behind/with text
      { p: 1.00, x: 50, y: 80 }, // Exits downward toward landing
    ];

    const clamped = Math.min(1, prog);
    for (let i = 0; i < waypoints.length - 1; i++) {
      const w0 = waypoints[i];
      const w1 = waypoints[i + 1];
      if (clamped <= w1.p) {
        const segmentLength = w1.p - w0.p;
        const t = segmentLength > 0 ? (clamped - w0.p) / segmentLength : 0;
        const x = w0.x + (w1.x - w0.x) * t;
        const y = w0.y + (w1.y - w0.y) * t;
        const tiltY = (w1.x - w0.x) * 0.7;
        const scale = clamped > 0.93 ? 1.0 - ((clamped - 0.93) / 0.07) * 0.4 : 1.0;
        const opacity = clamped > 0.93 ? 1 - (clamped - 0.93) / 0.07 : 1;
        return { x, y, scale, tiltY, opacity };
      }
    }
    return { x: 50, y: 80, scale: 0.6, tiltY: 0, opacity: 0 };
  };

  useEffect(() => {
    const centers = [0.08, 0.24, 0.40, 0.56, 0.72];
    const windowSize = 0.09;

    const applyRingTransform = (ring, rotation) => {
      if (ringWrapperRef.current) {
        ringWrapperRef.current.style.transform =
          `translate3d(calc(${ring.x}vw - 50%), calc(${ring.y}vh - 50%), 0) scale(${ring.scale}) rotateY(${ring.tiltY}deg) rotateZ(${rotation}deg)`;
        ringWrapperRef.current.style.opacity = ring.opacity !== undefined ? ring.opacity : 1;
      }
    };

    const applyCameraTransform = (p) => {
      if (cameraCanvasRef.current) {
        const camY = Math.min(525, Math.max(0, Math.max(0, p) * 730));
        cameraCanvasRef.current.style.transform = `translate3d(0, -${camY}vh, 0)`;
      }
    };

    const applyCardTransforms = (p) => {
      for (let i = 0; i < PROBLEMS.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const center = centers[i];
        const dist = Math.abs(p - center);

        let opacity = 0;
        let translateY = 0;
        let scale = 0.95;

        if (dist < windowSize) {
          const factor = 1 - (dist / windowSize);
          opacity = Math.max(0, Math.min(1, factor * 1.3));
          translateY = (1 - factor) * (p < center ? 25 : -25);
          scale = 0.95 + factor * 0.05;
        }

        el.style.opacity = opacity;
        el.style.transform = `translate3d(0, calc(-50% + ${translateY}px), 0) scale(${scale})`;
        el.style.pointerEvents = opacity > 0.6 ? 'auto' : 'none';
      }
    };

    const applyConclusionTransform = (p) => {
      if (!conclusionRef.current) return;
      let textOpacity = 0;
      let textScale = 0.8;
      if (p > 0.82) {
        if (p <= 0.91) {
          const t = (p - 0.82) / 0.09;
          textOpacity = t;
          textScale = 0.8 + (t * 0.3);
        } else {
          const t = (p - 0.91) / 0.09;
          textOpacity = 1 - Math.min(1, t);
          textScale = 1.1 + (t * 0.3);
        }
      }
      conclusionRef.current.style.opacity = textOpacity;
      conclusionRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${textScale})`;
    };

    let isRunning = true;
    const startGlowDecay = () => {
      if (animFrameRef.current) return;
      const loop = () => {
        if (!isRunning) return;
        velocityRef.current *= 0.85;
        const speed = Math.min(Math.abs(velocityRef.current), 4);
        scrollSpeedRef.current = speed;

        if (ringGlowRef.current) {
          ringGlowRef.current.style.transform = `scale(${1 + speed * 0.12})`;
        }

        if (speed > 0.01) {
          animFrameRef.current = requestAnimationFrame(loop);
        } else {
          animFrameRef.current = null;
          if (ringGlowRef.current) {
            ringGlowRef.current.style.transform = 'scale(1)';
          }
        }
      };
      animFrameRef.current = requestAnimationFrame(loop);
    };

    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const windowHeight = window.innerHeight;
      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const sectionHeight = section.offsetHeight;

      const scrollIntoSection = -rect.top;
      const totalScrollable = sectionHeight - windowHeight;

      const enterP = Math.max(0, Math.min(1, window.scrollY / Math.max(sectionTop, 1)));

      let p = 0;
      if (scrollIntoSection >= 0) {
        p = Math.max(0, Math.min(1, scrollIntoSection / Math.max(totalScrollable, 1)));
      } else {
        p = -1 + enterP;
      }

      // Lock the 100vh stage strictly to the viewport while inside the section
      if (stageRef.current) {
        if (scrollIntoSection < 0) {
          stageRef.current.style.position = 'absolute';
          stageRef.current.style.top = '0';
          stageRef.current.style.bottom = 'auto';
        } else if (scrollIntoSection <= totalScrollable) {
          stageRef.current.style.position = 'fixed';
          stageRef.current.style.top = '0';
          stageRef.current.style.bottom = 'auto';
        } else {
          stageRef.current.style.position = 'absolute';
          stageRef.current.style.top = 'auto';
          stageRef.current.style.bottom = '0';
        }
      }

      currentProgressRef.current = p;

      // 1:1 Direct synchronous DOM updates — zero React re-render lag
      const ring = computeRingPosition(p);
      const targetRotation = Math.max(0, p) * 1440;

      applyRingTransform(ring, targetRotation);
      applyCameraTransform(p);
      applyCardTransforms(p);
      applyConclusionTransform(p);

      if (scrollHintRef.current) {
        const nextText = p > 0.96 ? 'CONTINUE TO LANDING PAGE' : 'SCROLL TO EXPLORE ARCHITECTURE';
        if (scrollHintRef.current.textContent !== nextText) {
          scrollHintRef.current.textContent = nextText;
        }
      }

      // Only trigger React state update when the active pill index changes (5 times total)
      const stage = Math.min(4, Math.max(0, Math.floor(Math.max(0, p) * 5)));
      if (stage !== activeStageRef.current) {
        activeStageRef.current = stage;
        setActiveStage(stage);
      }

      // Track velocity for subtle glow effect
      const now = Date.now();
      const dt = Math.max(now - lastTimeRef.current, 16);
      const dy = window.scrollY - lastScrollYRef.current;
      velocityRef.current = dy / dt;
      lastScrollYRef.current = window.scrollY;
      lastTimeRef.current = now;

      if (Math.abs(velocityRef.current) > 0.05) {
        startGlowDecay();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      isRunning = false;
      window.removeEventListener('scroll', handleScroll);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const scrollToMilestone = (idx) => {
    const section = sectionRef.current;
    if (!section) return;
    const centers = [0.08, 0.24, 0.40, 0.56, 0.72];
    const targetP = centers[idx];
    const rect = section.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const totalScrollable = section.offsetHeight - window.innerHeight;
    const targetY = sectionTop + targetP * totalScrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="storyline"
      ref={sectionRef}
      style={{
        position: 'relative',
        height: '600vh',
        backgroundColor: '#050507',
      }}
    >
      {/* VIEWPORT STAGE (fixed while active so it never drifts off screen) */}
      <div
        ref={stageRef}
        style={{
          left: 0,
          width: '100%',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 40,
          perspective: '1200px',
          overflow: 'hidden',
        }}
      >
        {/* Ambient background glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 50% 50%, rgba(212, 168, 83, 0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Milestone Stage Tracker */}
        <div
          style={{
            position: 'absolute',
            top: '85px',
            left: 'clamp(20px, 4vw, 48px)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            zIndex: 60,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.72rem',
              letterSpacing: '0.24em',
              color: 'var(--gold-primary)',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gold-primary)', boxShadow: '0 0 8px var(--gold-primary)' }} />
            <span>MOUAL S-NAVIGATOR</span>
          </div>

          <div style={{ width: '36px', height: '1px', background: 'rgba(212, 168, 83, 0.3)' }} />

          {/* 5 Interactive Stage Pills */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {[0, 1, 2, 3, 4].map((idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={idx}
                  onClick={() => scrollToMilestone(idx)}
                  title={`Jump to Problem 0${idx + 1}`}
                  style={{
                    width: isActive ? '28px' : '10px',
                    height: '6px',
                    borderRadius: '3px',
                    background: isActive ? 'var(--gold-primary)' : 'rgba(255, 255, 255, 0.22)',
                    boxShadow: isActive ? '0 0 10px var(--gold-primary)' : 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'all 0.3s ease',
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* THE TRAVELER RING — positioned via rAF transform for zero-lag scroll sync */}
        {/* Anchored at top-left; the rAF loop positions it via translate3d(Xvw, Yvh, 0) */}
        <div
          ref={ringWrapperRef}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 'clamp(100px, 12vw, 180px)',
            height: 'clamp(100px, 12vw, 180px)',
            zIndex: 55,
            pointerEvents: 'none',
            willChange: 'transform, opacity',
          }}
          className="navigator-ring-wrapper"
        >
          <div
            ref={ringGlowRef}
            style={{
              position: 'absolute',
              inset: '6%',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(212, 168, 83, 0.55) 0%, rgba(140, 103, 33, 0.2) 55%, transparent 75%)',
              filter: 'blur(22px)',
              opacity: 0.9,
            }}
          />
          <img
            ref={ringImgRef}
            src="/assets/ring_guide.png"
            alt="MOUAL Navigator Ring"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              filter: 'drop-shadow(0 0 12px rgba(212, 168, 83, 0.5))',
              userSelect: 'none',
            }}
          />
        </div>

        {/* EXPANSIVE CANVAS FOR S-CURVE (camera-tracked, for cards only) */}
        <div
          ref={cameraCanvasRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '620vh',
            willChange: 'transform',
            pointerEvents: 'none',
          }}
        >
          <svg
            viewBox="0 0 100 620"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 15,
              display: 'none',
            }}
          >
            <defs>
              <linearGradient id="goldTrackGradSerp" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#D4A853" stopOpacity="0.15" />
                <stop offset="10%" stopColor="#FDE8B3" stopOpacity="0.80" />
                <stop offset="35%" stopColor="#D4A853" stopOpacity="0.85" />
                <stop offset="60%" stopColor="#FDE8B3" stopOpacity="0.80" />
                <stop offset="85%" stopColor="#D4A853" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#8C6721" stopOpacity="0.30" />
              </linearGradient>
            </defs>
            <path
              d="
                M 50, 50
                C 52, 65 56, 75 56, 90
                C 56, 115 75, 125 75, 150
                C 75, 175 44, 185 44, 210
                C 44, 235 25, 245 25, 270
                C 25, 295 56, 305 56, 330
                C 56, 355 75, 365 75, 390
                C 75, 415 44, 425 44, 450
                C 44, 475 25, 485 25, 510
                C 25, 535 56, 545 56, 570
                C 56, 595 50, 605 50, 615
              "
              fill="none"
              stroke="url(#goldTrackGradSerp)"
              strokeWidth="0.8"
              opacity="0.85"
            />
          </svg>

          {/* 5 PROBLEM CARDS */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              maxWidth: '1540px',
              margin: '0 auto',
              pointerEvents: 'none',
              zIndex: 45,
            }}
          >
            {PROBLEMS.map((prob, idx) => {
              const isRightSide = prob.side === 'right';

              return (
                <div
                  key={prob.id}
                  ref={(el) => { cardRefs.current[idx] = el; }}
                  style={{
                    position: 'absolute',
                    top: `${prob.canvasY}vh`,
                    left: isRightSide ? 'auto' : 'clamp(20px, 4vw, 55px)',
                    right: isRightSide ? 'clamp(20px, 4vw, 55px)' : 'auto',
                    width: 'min(720px, 52vw)',
                    maxWidth: '94%',
                    maxHeight: 'calc(100vh - 160px)',
                    willChange: 'transform, opacity',
                  }}
                  className="storyline-feature-card"
                >
                  <div
                    style={{
                      background: 'rgba(12, 11, 15, 0.94)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255, 60, 60, 0.4)',
                      borderLeft: isRightSide ? '3px solid rgba(255, 50, 50, 0.8)' : '1px solid rgba(255, 60, 60, 0.4)',
                      borderRight: !isRightSide ? '3px solid rgba(255, 50, 50, 0.8)' : '1px solid rgba(255, 60, 60, 0.4)',
                      borderRadius: '24px',
                      padding: 'clamp(24px, 3.6vh, 38px)',
                      boxShadow: isRightSide
                        ? '0 25px 60px rgba(0, 0, 0, 0.85), -6px 0 40px rgba(255, 60, 60, 0.35), 0 0 25px rgba(255, 60, 60, 0.2)'
                        : '0 25px 60px rgba(0, 0, 0, 0.85), 6px 0 40px rgba(255, 60, 60, 0.35), 0 0 25px rgba(255, 60, 60, 0.2)',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: '8%',
                        right: '8%',
                        height: '2px',
                        background: 'linear-gradient(90deg, transparent, rgba(255, 60, 60, 0.8), transparent)',
                        boxShadow: '0 0 15px rgba(255, 60, 60, 0.8)',
                      }}
                    />

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '6px 18px',
                        borderRadius: '20px',
                        background: 'rgba(255, 60, 60, 0.15)',
                        border: '1px solid rgba(255, 60, 60, 0.5)',
                        boxShadow: '0 0 15px rgba(255, 60, 60, 0.3)',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.85rem',
                        fontWeight: 400,
                        letterSpacing: '0.22em',
                        color: '#ff9a9a',
                        marginBottom: '16px',
                      }}
                    >
                      <span>{prob.tag}</span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)',
                        fontWeight: 300,
                        letterSpacing: '0.1em',
                        color: '#FFFFFF',
                        textTransform: 'uppercase',
                        lineHeight: 1.25,
                        margin: '0 0 10px 0',
                      }}
                    >
                      {prob.title}
                    </h3>

                    <div
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.9rem',
                        letterSpacing: '0.2em',
                        color: '#ff9a9a',
                        textTransform: 'uppercase',
                        marginBottom: '18px',
                        opacity: 0.95,
                      }}
                    >
                      {prob.subtitle}
                    </div>

                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'clamp(1rem, 1.3vw, 1.2rem)',
                        lineHeight: 1.65,
                        color: 'rgba(255, 255, 255, 0.85)',
                        margin: '0 0 24px 0',
                        letterSpacing: '0.03em',
                      }}
                    >
                      {prob.description}
                    </p>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '14px',
                        paddingTop: '16px',
                        borderTop: '1px solid rgba(255, 80, 80, 0.1)',
                      }}
                    >
                      {prob.metrics.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          style={{
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.06)',
                            borderRadius: '14px',
                            padding: '10px 18px',
                          }}
                        >
                          <div
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: 'clamp(1.3rem, 2vw, 1.8rem)',
                              fontWeight: 300,
                              color: '#ffb3b3',
                              letterSpacing: '0.05em',
                            }}
                          >
                            {m.value}
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.8rem',
                              letterSpacing: '0.14em',
                              color: 'rgba(255, 255, 255, 0.75)',
                              textTransform: 'uppercase',
                              marginTop: '4px',
                            }}
                          >
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* FINAL CONCLUSION GLOWING TEXT */}
          <div
            ref={conclusionRef}
            style={{
              position: 'absolute',
              top: '575vh',
              left: '50%',
              width: '100%',
              maxWidth: '1200px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 20px',
              willChange: 'transform, opacity',
              pointerEvents: 'none',
              zIndex: 70,
            }}
          >
            <div 
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '120vw',
                height: '500px',
                background: 'radial-gradient(ellipse at center, rgba(5,5,7,0.95) 0%, rgba(5,5,7,0.7) 40%, transparent 75%)',
                filter: 'blur(20px)',
                zIndex: 0,
              }}
            />
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
                fontWeight: 300,
                color: '#fff',
                lineHeight: 1.25,
                letterSpacing: '0.07em',
                maxWidth: '1000px',
                zIndex: 10,
                position: 'relative',
                textShadow: '0px 10px 30px rgba(0,0,0,0.9)',
              }}
            >
              What if every transaction, every gram, and every rupee was <br />
              <span className="gold-text-gradient" style={{ fontStyle: 'normal', fontWeight: 300, letterSpacing: '0.1em', display: 'inline-block', marginTop: '16px' }}>already under control?</span>
            </h2>
          </div>

        </div>

        {/* Bottom scroll hint indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.68rem',
            letterSpacing: '0.22em',
            color: 'rgba(212, 168, 83, 0.65)',
            textTransform: 'uppercase',
            pointerEvents: 'none',
            zIndex: 60,
          }}
        >
          <span ref={scrollHintRef}>SCROLL TO EXPLORE ARCHITECTURE</span>
          <span style={{ fontSize: '0.9rem' }}>↓</span>
        </div>
      </div>
    </section>
  );
}
