'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Compass, Zap, Flame } from 'lucide-react';

export default function ScrollTravelerRing({ activeMilestone, totalMilestones = 6 }) {
  const [scrollY, setScrollY] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [isBraking, setIsBraking] = useState(false);
  const [travelerTop, setTravelerTop] = useState(120);
  const lastScrollYRef = useRef(0);
  const lastTimeRef = useRef(Date.now());
  const brakeTimeoutRef = useRef(null);
  const animFrameRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const now = Date.now();
      const dt = Math.max(now - lastTimeRef.current, 16);
      const rawVelocity = (currentScroll - lastScrollYRef.current) / dt;

      setVelocity(rawVelocity);
      setScrollY(currentScroll);

      // Rotational acceleration based on scroll speed
      setRotation(prev => prev + rawVelocity * 28);

      // Section calculation for traveler progress
      const featureSection = document.getElementById('features-storyline');
      if (featureSection) {
        const rect = featureSection.getBoundingClientRect();
        const sectionTop = featureSection.offsetTop;
        const sectionHeight = featureSection.offsetHeight;
        const relativeScroll = Math.max(0, Math.min(window.scrollY - sectionTop + window.innerHeight * 0.35, sectionHeight));
        const progress = relativeScroll / sectionHeight;
        
        // Clamped traveler vertical position
        const minTop = 80;
        const maxTop = sectionHeight - 120;
        setTravelerTop(minTop + progress * (maxTop - minTop));
      }

      // Detect braking when scrolling abruptly slows down or stops
      if (Math.abs(rawVelocity) > 0.8) {
        setIsBraking(false);
        if (brakeTimeoutRef.current) clearTimeout(brakeTimeoutRef.current);
        brakeTimeoutRef.current = setTimeout(() => {
          setIsBraking(true);
          setTimeout(() => setIsBraking(false), 550);
        }, 120);
      }

      lastScrollYRef.current = currentScroll;
      lastTimeRef.current = now;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (brakeTimeoutRef.current) clearTimeout(brakeTimeoutRef.current);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Idle gentle rotation when static
  useEffect(() => {
    let idleAngle = 0;
    const idleLoop = () => {
      if (Math.abs(velocity) < 0.05) {
        idleAngle += 0.4;
        setRotation(prev => prev + 0.35);
      }
      animFrameRef.current = requestAnimationFrame(idleLoop);
    };
    animFrameRef.current = requestAnimationFrame(idleLoop);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [velocity]);

  // Dynamic visual physics properties
  const speedFactor = Math.min(Math.abs(velocity), 4);
  const tiltX = Math.max(-25, Math.min(25, velocity * 8));
  const glowIntensity = Math.min(1, 0.3 + speedFactor * 0.25);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        width: '180px',
        zIndex: 40,
        pointerEvents: 'none',
      }}
      className="traveler-track-container"
    >
      {/* Golden Vertical Milestone Guide Rail */}
      <div 
        style={{
          position: 'absolute',
          left: '78px',
          top: '40px',
          bottom: '80px',
          width: '3px',
          background: 'linear-gradient(180deg, rgba(212, 168, 83, 0.1) 0%, rgba(212, 168, 83, 0.8) 15%, rgba(254, 232, 179, 0.95) 50%, rgba(212, 168, 83, 0.8) 85%, rgba(212, 168, 83, 0.1) 100%)',
          boxShadow: '0 0 16px rgba(212, 168, 83, 0.6), 0 0 30px rgba(212, 168, 83, 0.3)',
          borderRadius: '3px',
        }}
      >
        {/* Animated energy pulses travelling down the rail */}
        <div
          style={{
            position: 'absolute',
            left: '-2px',
            width: '7px',
            height: '40px',
            background: 'linear-gradient(180deg, transparent, #FFFFFF, transparent)',
            borderRadius: '4px',
            animation: 'railPulse 3.5s infinite linear',
            boxShadow: '0 0 15px #FFF',
          }}
        />
      </div>

      {/* THE 3D SCROLL TRAVELER RING (RING 2.webp) */}
      <div
        style={{
          position: 'absolute',
          left: '30px',
          top: `${travelerTop}px`,
          width: '100px',
          height: '100px',
          transition: isBraking 
            ? 'top 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)' 
            : 'top 0.12s linear',
          transform: `
            perspective(700px)
            rotateX(${tiltX}deg)
            rotateZ(${rotation}deg)
            scale(${isBraking ? '1.18, 0.82' : `${1 + speedFactor * 0.06}, ${1 - speedFactor * 0.03}`})
          `,
          transformOrigin: 'center center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Shockwave Ring emitted when braking abruptly */}
        {isBraking && (
          <div
            style={{
              position: 'absolute',
              inset: '-30px',
              borderRadius: '50%',
              border: '2px solid rgba(254, 232, 179, 0.8)',
              animation: 'brakeShockwave 0.5s ease-out forwards',
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Speed trail / sparks when fast scrolling */}
        {speedFactor > 0.8 && (
          <div
            style={{
              position: 'absolute',
              inset: '-15px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(234, 196, 114, 0.4) 0%, transparent 70%)',
              filter: 'blur(10px)',
              pointerEvents: 'none',
              animation: 'speedGlow 0.3s infinite alternate',
            }}
          />
        )}

        {/* Ambient Ring Halo */}
        <div
          style={{
            position: 'absolute',
            inset: '-10px',
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(212, 168, 83, ${glowIntensity}) 0%, transparent 70%)`,
            filter: 'blur(12px)',
            pointerEvents: 'none',
          }}
        />

        {/* The Traveling Ring Graphic */}
        <img
          src="/assets/RING 2.webp"
          alt="Moual ERP Scroll Traveler Ring"
          style={{
            width: '90px',
            height: '90px',
            objectFit: 'contain',
            filter: `
              drop-shadow(0 10px 25px rgba(0,0,0,0.85)) 
              drop-shadow(0 0 ${15 + speedFactor * 12}px rgba(212, 168, 83, 0.7))
              brightness(${1.08 + speedFactor * 0.1})
            `,
            pointerEvents: 'auto',
            cursor: 'grab',
          }}
          title="Moual Scroll Traveler - I rotate and brake as you explore!"
        />

        {/* Dynamic Speedometer Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: '-28px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(12, 10, 16, 0.88)',
            border: '1px solid rgba(212, 168, 83, 0.4)',
            backdropFilter: 'blur(8px)',
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '0.65rem',
            color: 'var(--gold-light)',
            fontWeight: 300,
            letterSpacing: '0.08em',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.6)',
          }}
        >
          {isBraking ? (
            <span style={{ color: '#F59E0B' }}>BRAKING</span>
          ) : speedFactor > 0.5 ? (
            <>
              <Flame size={10} color="#EF4444" />
              <span>{(speedFactor * 32).toFixed(0)} RPM</span>
            </>
          ) : (
            <>
              <Compass size={10} color="var(--gold-primary)" />
              <span>EXPLORING</span>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes railPulse {
          0% { top: 0%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { top: 98%; opacity: 0; }
        }
        @keyframes brakeShockwave {
          0% { transform: scale(0.6); opacity: 1; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes speedGlow {
          0% { transform: scale(0.95); opacity: 0.5; }
          100% { transform: scale(1.15); opacity: 0.9; }
        }
        @media (max-width: 900px) {
          .traveler-track-container {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
