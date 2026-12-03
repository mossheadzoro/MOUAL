'use client';

import React, { useState } from 'react';
import { 
  Search, 
  BookOpen, 
  FileQuestion, 
  Calculator, 
  Map, 
  Sparkles
} from 'lucide-react';
import ScrollTravelerRing from './ScrollTravelerRing';

export default function FeatureStoryline() {
  const [activeTab, setActiveTab] = useState(0);

  const problems = [
    {
      id: "problem-1",
      badge: "THE WAITING GAME",
      title: "Lost in the Showroom",
      tagline: "A customer waiting while the salesman searches for a product.",
      icon: Search,
      description: "Precious minutes are lost when inventory isn't accurately mapped. The customer's excitement fades into frustration as staff scramble to find that specific ring they saw."
    },
    {
      id: "problem-2",
      badge: "MANUAL LEDGERS",
      title: "The Stock Nightmare",
      tagline: "The owner checking multiple registers for gold stock.",
      icon: BookOpen,
      description: "Endless pages, manual tallying, and the constant fear of a mismatch. Reconciling daily stock across multiple physical registers leaves no time for true business growth."
    },
    {
      id: "problem-3",
      badge: "DOCUMENTATION",
      title: "The Missing Invoice",
      tagline: "A purchase bill getting lost.",
      icon: FileQuestion,
      description: "A customer walks in for an exchange, but the paper bill is lost. Manual record-keeping leads to disputes over purity, making charges, and the original value."
    },
    {
      id: "problem-4",
      badge: "CALCULATION ERRORS",
      title: "Mental Math Risks",
      tagline: "Staff manually calculating gold prices.",
      icon: Calculator,
      description: "Live rate fluctuations, multiple purities, stone deductions, and complex making charges. Human calculation errors on a single invoice can wipe out the entire profit margin."
    },
    {
      id: "problem-5",
      badge: "EXPANSION BLINDSPOT",
      title: "The Multi-Store Chaos",
      tagline: "The owner trying to understand how much stock is available across branches.",
      icon: Map,
      description: "Blind transfers, unaccounted karigar dust, and zero real-time visibility. Expanding to a second store feels impossible when the first one isn't fully under control."
    }
  ];

  return (
    <section
      id="features-storyline"
      style={{
        position: 'relative',
        minHeight: '200vh',
        width: '100%',
        padding: '100px 24px 140px',
        backgroundColor: '#070609',
        overflow: 'hidden',
      }}
    >
      {/* BACKGROUND LUXURY CUSHION TEXTURE */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/assets/ring3.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.07,
          filter: 'blur(30px) saturate(1.4)',
          pointerEvents: 'none',
          transform: 'scale(1.1)',
        }}
      />

      {/* Dark Vignette Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(7,6,9,0.7) 0%, #070609 85%)',
          pointerEvents: 'none',
        }}
      />

      {/* Section Header */}
      <div 
        style={{ 
          maxWidth: '1280px', 
          margin: '0 auto 80px', 
          paddingLeft: 'clamp(20px, 12vw, 140px)',
          position: 'relative',
          zIndex: 20
        }}
      >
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
            marginBottom: '16px',
          }}
        >
          <Sparkles size={13} color="var(--gold-primary)" />
          <span>The Reality of Retail</span>
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
            fontWeight: 300,
            lineHeight: 1.15,
            color: '#fff',
            marginBottom: '18px',
          }}
        >
          The <span className="gold-text-gradient">Chaos</span> Behind the Counter.
        </h2>

        <p
          style={{
            fontSize: '1.15rem',
            color: 'var(--text-muted)',
            maxWidth: '650px',
            lineHeight: 1.65,
          }}
        >
          Follow the golden ring as we explore the daily struggles of a growing jewellery business. From missing inventory to calculation errors, this is the reality before Moual.
        </p>
      </div>

      {/* Main Feature Container with Left Traveler Ring Rail */}
      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 30,
        }}
      >
        {/* THE 3D SCROLL TRAVELER RING COMPONENT */}
        <ScrollTravelerRing activeMilestone={activeTab} totalMilestones={problems.length} />

        {/* Milestone Cards Column (offset to the right of the traveler track) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '90px',
            paddingLeft: 'clamp(20px, 12vw, 150px)',
          }}
        >
          {problems.map((prob, idx) => {
            const Icon = prob.icon;
            return (
              <div
                key={prob.id}
                id={prob.id}
                className="glass-panel"
                style={{
                  padding: 'clamp(28px, 4vw, 46px)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.5s ease',
                  border: '1px solid rgba(212, 168, 83, 0.15)', // subtle gold border
                }}
              >
                {/* Milestone Counter Pill */}
                <div
                  style={{
                    position: 'absolute',
                    top: '24px',
                    right: '28px',
                    fontSize: '3rem',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 300,
                    color: 'rgba(212, 168, 83, 0.08)',
                    lineHeight: 1,
                    userSelect: 'none',
                  }}
                >
                  0{idx + 1}
                </div>

                {/* Module Badge */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: 'var(--gold-primary)',
                    fontSize: '0.76rem',
                    letterSpacing: '0.14em',
                    fontWeight: 300,
                    marginBottom: '16px',
                  }}
                >
                  <div 
                    style={{ 
                      width: '32px', 
                      height: '32px', 
                      borderRadius: '8px', 
                      background: 'rgba(212, 168, 83, 0.12)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      border: '1px solid rgba(212, 168, 83, 0.25)',
                    }}
                  >
                    <Icon size={17} color="var(--gold-primary)" />
                  </div>
                  <span>{prob.badge}</span>
                </div>

                {/* Card Title */}
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.7rem, 2.6vw, 2.3rem)',
                    fontWeight: 300,
                    color: '#fff',
                    marginBottom: '8px',
                  }}
                >
                  {prob.title}
                </h3>

                <div
                  style={{
                    fontSize: '1.2rem',
                    fontFamily: 'var(--font-editorial)',
                    fontStyle: 'normal',
                    color: '#e5e5e7',
                    marginBottom: '20px',
                  }}
                >
                  &ldquo;{prob.tagline}&rdquo;
                </div>

                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.7,
                    maxWidth: '820px',
                  }}
                >
                  {prob.description}
                </p>
              </div>
            );
          })}

          {/* Grand Conclusion Text */}
          <div 
            style={{
              marginTop: '120px',
              marginBottom: '60px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              padding: '80px 20px',
              borderTop: '1px solid rgba(212, 168, 83, 0.2)',
              background: 'linear-gradient(180deg, rgba(7,6,9,0) 0%, rgba(212, 168, 83, 0.05) 100%)',
              borderRadius: '24px',
            }}
          >
            {/* Soft Glow Behind the Text */}
            <div 
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '350px',
                height: '350px',
                background: 'radial-gradient(circle, rgba(212, 168, 83, 0.15) 0%, rgba(7,6,9,0) 70%)',
                filter: 'blur(50px)',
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
                maxWidth: '900px',
                zIndex: 10,
                position: 'relative',
                textShadow: '0px 10px 30px rgba(0,0,0,0.8)',
              }}
            >
              What if every transaction, every gram, and every rupee was <br />
              <span className="gold-text-gradient" style={{ fontStyle: 'normal', fontWeight: 300, display: 'inline-block', marginTop: '16px' }}>already under control?</span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}

