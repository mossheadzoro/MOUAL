'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Calculator, 
  PackageSearch, 
  ArrowRightLeft, 
  MapPin, 
  CalendarCheck, 
  RefreshCcw, 
  MessageSquare
} from 'lucide-react';

const MacWindow = ({ title, active, children, onVisibilityChange, index }) => {
  const ref = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        onVisibilityChange(index, entry.isIntersecting, entry.intersectionRatio);
      },
      { threshold: [0, 0.2, 0.5, 0.8, 1], rootMargin: '-10% 0px -10% 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index, onVisibilityChange]);

  return (
    <div 
      ref={ref}
      style={{
        width: '100%',
        minHeight: '400px',
        background: 'rgba(15, 14, 18, 0.85)',
        backdropFilter: 'blur(30px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '16px',
        boxShadow: active ? '0 30px 80px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 40px rgba(212,168,83,0.1)' : '0 10px 40px rgba(0, 0, 0, 0.5)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        marginBottom: '20vh',
        transition: 'all 0.5s ease',
        transform: active ? 'scale(1)' : 'scale(0.98)',
        opacity: active ? 1 : 0.6,
      }}
    >
      {/* Mac Header */}
      <div style={{
        height: '40px',
        background: 'rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: '8px'
      }}>
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
        
        <div style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.4)',
          letterSpacing: '0.05em'
        }}>
          {title}
        </div>
      </div>
      <div style={{ flex: 1, padding: '24px', position: 'relative' }}>
        {children}
      </div>
    </div>
  );
};

// Hook for continuous looping animation when active
const useLoopingProgress = (isActive, duration = 3000) => {
  const [progress, setProgress] = useState(0);
  const requestRef = useRef();
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (!isActive) {
      setProgress(0);
      startTimeRef.current = null;
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      return;
    }

    const animate = (time) => {
      if (!startTimeRef.current) startTimeRef.current = time;
      const elapsed = time - startTimeRef.current;
      // Loop from 0 to 1 over 'duration' ms
      const p = (elapsed % duration) / duration;
      setProgress(p);
      requestRef.current = requestAnimationFrame(animate);
    };
    
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isActive, duration]);

  return progress;
};

export default function InteractiveFeatures({ onOpenDemo }) {
  const containerRef = useRef(null);
  const [globalProgress, setGlobalProgress] = useState(0);
  const [smoothProgress, setSmoothProgress] = useState(0);
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const animFrameRef = useRef(null);
  const [activeWindow, setActiveWindow] = useState(0);
  const [windowRatios, setWindowRatios] = useState({});

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!containerRef.current) {
            ticking = false;
            return;
          }
          const rect = containerRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          
          const scrollableDistance = rect.height - windowHeight;
          let progress = 0;
          
          if (rect.top > 0) {
            progress = 0;
          } else if (rect.bottom < windowHeight) {
            progress = 1;
          } else {
            progress = Math.abs(rect.top) / scrollableDistance;
          }
          setGlobalProgress(prev => (Math.abs(prev - progress) > 0.002 ? progress : prev));
          setSmoothProgress(prev => (Math.abs(prev - progress) > 0.002 ? progress : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleVisibilityChange = (index, isIntersecting, ratio) => {
    setWindowRatios(prev => ({ ...prev, [index]: ratio }));
  };

  // Determine the active window stably based on highest visibility ratio
  useEffect(() => {
    let maxRatio = -1;
    let maxIndex = activeWindow;
    
    Object.entries(windowRatios).forEach(([index, ratio]) => {
      if (ratio > maxRatio) {
        maxRatio = ratio;
        maxIndex = Number(index);
      }
    });

    // Only update if the leading window is at least somewhat visible, preventing flickering
    if (maxRatio > 0.15 && maxIndex !== activeWindow) {
      setActiveWindow(maxIndex);
    }
  }, [windowRatios, activeWindow]);

  const getRatio = (index) => windowRatios[index] || 0;

  return (
    <section 
      ref={containerRef}
      style={{
        position: 'relative',
        background: '#050507',
        paddingTop: '20vh',
        paddingBottom: '20vh'
      }}
    >
      {/* Background Atmosphere */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, rgba(212, 168, 83, 0.03) 0%, transparent 70%)',
          pointerEvents: 'none',
          position: 'fixed'
        }}
      />

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        position: 'relative',
        zIndex: 10
      }}>
        
        {/* Left Column (Sticky Track for Ring) */}
        <div style={{
          flex: '0 0 35%',
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
        }}>
          
          <div style={{ textAlign: 'center', marginBottom: '40px', minHeight: '180px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {/* Using a key on the wrapper forces a fresh fade-in animation when activeWindow changes, avoiding visual clashing */}
            <div key={activeWindow} style={{ animation: 'fadeIn 0.5s ease-out' }}>
              <h2 style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.8rem, 2.5vw, 2.5rem)',
                fontWeight: 300,
                color: '#fff',
                marginBottom: '16px',
                letterSpacing: '-0.02em'
              }}>
                {activeWindow === 0 && "One Sale. Everything Updates."}
                {activeWindow === 1 && "Physical Movement. Digital Precision."}
                {activeWindow === 2 && "Streamlined Purchasing"}
                {activeWindow === 3 && "Multi-Branch Sync"}
                {activeWindow === 4 && "Booking Management"}
                {activeWindow === 5 && "Seamless Exchanges"}
                {activeWindow === 6 && "AI Powered Analytics"}
              </h2>
              <p style={{
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.6,
                fontSize: '1.05rem'
              }}>
                {activeWindow === 0 && "Watch as a single transaction automatically calculates live gold rates, making charges, and GST, instantly generating a professional invoice while simultaneously deducting from your live stock."}
                {activeWindow === 1 && "When jewellery moves from your vault to the customer, Moual tracks it instantly. Real-time ledger updates mean zero discrepancies at the end of the day."}
                {activeWindow === 2 && "Streamline supplier orders and inventory restocking with intelligent purchasing workflows."}
                {activeWindow === 3 && "Keep all your branch locations synchronized in real-time with centralized control."}
                {activeWindow === 4 && "Manage customer bookings, advance payments, and custom orders effortlessly."}
                {activeWindow === 5 && "Handle returns, old gold exchanges, and buybacks with transparent calculations."}
                {activeWindow === 6 && "Leverage AI-powered insights for sales forecasting, trend analysis, and stock optimization."}
              </p>
            </div>
          </div>

          {/* The Falling Ring */}
          <div
            style={{
              position: 'absolute',
              zIndex: 50,
              width: '80px',
              height: '80px',
              top: `calc(20vh + ${globalProgress * 60}vh)`, // Direct tracking with zero lag
              left: '50%',
              transform: `translate(-50%, -50%) rotate(${globalProgress * 4320}deg)`,
              pointerEvents: 'none',
            }}
          >
             <img
                src="/assets/ring_guide.png"
                alt="MOUAL Action Ring"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 0 15px rgba(212, 168, 83, 0.5))'
                }}
              />
          </div>
        </div>

        {/* Right Column (Scrolling Mac Windows) */}
        <div style={{ flex: '1', padding: '10vh 40px 20vh 40px' }}>
          
          {/* STAGE 1: BILLING */}
          <MacWindow title="Smart Billing" index={0} active={activeWindow === 0} onVisibilityChange={handleVisibilityChange}>
            {(() => {
               // Use looping progress (e.g. 5 seconds cycle) instead of scroll intersection ratio
               const p = useLoopingProgress(activeWindow === 0, 5000);
               return (
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ flex: 2, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '24px' }}>
                    <h3 style={{ color: '#fff', margin: '0 0 20px 0', fontFamily: 'var(--font-sans)', fontSize: '1.2rem', fontWeight: 300 }}>New Invoice #INV-8492</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', background: p > 0.3 ? 'rgba(212,168,83,0.1)' : 'rgba(0,0,0,0.2)', border: '1px solid rgba(212,168,83,0.2)', borderRadius: '8px', transition: 'all 0.3s' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div>
                          <div style={{ color: p > 0.3 ? '#fff' : 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-sans)', transition: 'color 0.3s' }}>22K Gold Ring</div>
                          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>18.42g</div>
                        </div>
                      </div>
                      <div style={{ color: p > 0.4 ? 'var(--gold-primary)' : 'rgba(255,255,255,0.1)', transition: 'color 0.3s', alignSelf: 'center' }}>
                        {p > 0.4 ? '₹ 1,37,229' : '---'}
                      </div>
                    </div>
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px', marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                        <span>Live Rate (₹7,450/g)</span>
                        <span style={{ opacity: p > 0.5 ? 1 : 0, transition: 'opacity 0.3s' }}>₹ 1,37,229</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                        <span>Making Charges (12%)</span>
                        <span style={{ opacity: p > 0.6 ? 1 : 0, transition: 'opacity 0.3s' }}>₹ 16,467</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                        <span>GST (3%)</span>
                        <span style={{ opacity: p > 0.7 ? 1 : 0, transition: 'opacity 0.3s' }}>₹ 4,611</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', fontSize: '1.2rem', marginTop: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        <span>Total Amount</span>
                        <span style={{ opacity: p > 0.8 ? 1 : 0, color: 'var(--gold-primary)', transition: 'opacity 0.3s' }}>₹ 1,58,307</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                      <PackageSearch size={32} color="rgba(255,255,255,0.2)" style={{ marginBottom: '16px' }} />
                      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', letterSpacing: '0.1em' }}>LIVE INVENTORY (22K)</div>
                      <div style={{ fontSize: '2rem', fontFamily: 'var(--font-sans)', marginTop: '8px', color: p > 0.9 ? '#ff5f56' : '#fff', transition: 'color 0.3s' }}>
                        {p > 0.9 ? '1,230.18g' : '1,248.60g'}
                      </div>
                      <div style={{ color: '#ff5f56', fontSize: '0.9rem', marginTop: '8px', opacity: p > 0.9 ? 1 : 0, transition: 'opacity 0.3s' }}>
                        - 18.42g (Sale)
                      </div>
                    </div>
                  </div>
                </div>
               );
            })()}
          </MacWindow>

          {/* STAGE 2: INVENTORY */}
          <MacWindow title="Live Inventory Movement" index={1} active={activeWindow === 1} onVisibilityChange={handleVisibilityChange}>
            {(() => {
               const p = useLoopingProgress(activeWindow === 1, 4000);
               return (
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '40px 0' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '40px', width: '100%', justifyContent: 'center' }}>
                     <div style={{ background: 'rgba(212,168,83,0.1)', border: '1px solid rgba(212,168,83,0.3)', padding: '30px', borderRadius: '16px', textAlign: 'center', width: '220px' }}>
                        <div style={{ color: 'var(--gold-primary)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '8px' }}>VAULT INVENTORY</div>
                        <div style={{ color: '#fff', fontSize: '1.5rem' }}>{p > 0.7 ? '1,230.18g' : '1,248.60g'}</div>
                     </div>
                     <div style={{ flex: 1, maxWidth: '200px', height: '2px', background: 'rgba(255,255,255,0.1)', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '-10px', left: `${p * 100}%`, transition: 'left 0.2s linear', color: 'var(--gold-primary)' }}>●</div>
                     </div>
                     <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', padding: '30px', borderRadius: '16px', textAlign: 'center', width: '220px', transition: 'all 0.3s', boxShadow: p > 0.7 ? '0 0 30px rgba(212,168,83,0.2)' : 'none' }}>
                        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '8px' }}>CUSTOMER</div>
                        <div style={{ color: p > 0.7 ? 'var(--gold-primary)' : 'rgba(255,255,255,0.2)', fontSize: '1.2rem', transition: 'color 0.3s' }}>
                          {p > 0.7 ? 'Received' : 'Waiting...'}
                        </div>
                     </div>
                   </div>
                   <div style={{ marginTop: '60px', padding: '20px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px', borderLeft: '4px solid #27c93f', opacity: p > 0.8 ? 1 : 0, transform: `translateY(${p > 0.8 ? 0 : 20}px)`, transition: 'all 0.4s ease' }}>
                      <div style={{ color: '#27c93f', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '4px' }}>LEDGER AUTOMATICALLY UPDATED</div>
                      <div style={{ color: '#fff', fontFamily: 'monospace' }}>[14:32:01] SALE #MOU-10482 COMPLETED. 18.42g DEDUCTED FROM BRANCH A.</div>
                   </div>
                </div>
               );
            })()}
          </MacWindow>

          {/* STAGE 3: PURCHASE */}
          <MacWindow title="Bullion Purchase Panel" index={2} active={activeWindow === 2} onVisibilityChange={handleVisibilityChange}>
            {(() => {
               const p = useLoopingProgress(activeWindow === 2, 4000);
               return (
                <div style={{ display: 'flex', gap: '20px', padding: '20px 0' }}>
                   <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '24px', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginBottom: '16px', letterSpacing: '0.1em' }}>SUPPLIER INVOICE</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px' }}>
                          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' }}>SUPPLIER</div>
                          <div style={{ color: '#fff', fontSize: '0.9rem' }}>Shree Bullions Ltd.</div>
                        </div>
                        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px' }}>
                          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' }}>PURITY</div>
                          <div style={{ color: '#fff', fontSize: '0.9rem' }}>24K (99.9%)</div>
                        </div>
                      </div>
                      <div style={{ 
                        position: 'absolute', top: p > 0.3 ? '100%' : '0%', left: 0, right: 0, height: '2px', 
                        background: '#27c93f', boxShadow: '0 0 15px #27c93f', opacity: p > 0.3 && p < 0.8 ? 1 : 0,
                        transition: 'top 1s ease-in-out, opacity 0.3s' 
                      }} />
                   </div>
                   <div style={{ flex: 1, padding: '16px', background: p > 0.8 ? 'rgba(39,201,63,0.1)' : 'rgba(0,0,0,0.3)', border: p > 0.8 ? '1px solid rgba(39,201,63,0.3)' : '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center', transition: 'all 0.4s', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                       <div style={{ color: p > 0.8 ? '#27c93f' : 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginBottom: '8px' }}>STORE INVENTORY (24K)</div>
                       <div style={{ color: '#fff', fontSize: '2rem', transition: 'all 0.3s' }}>
                         {p > 0.8 ? '2,748.50g' : '2,248.50g'}
                       </div>
                       <div style={{ color: '#27c93f', fontSize: '1rem', marginTop: '8px', opacity: p > 0.8 ? 1 : 0, transition: 'opacity 0.3s' }}>+500.00g Added</div>
                   </div>
                </div>
               );
            })()}
          </MacWindow>

          {/* STAGE 4: BRANCH */}
          <MacWindow title="Inter-Branch Transfer" index={3} active={activeWindow === 3} onVisibilityChange={handleVisibilityChange}>
            {(() => {
               const p = useLoopingProgress(activeWindow === 3, 5000);
               return (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', padding: '0 40px', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '40px', left: '120px', right: '120px', height: '2px', background: 'rgba(255,255,255,0.05)', zIndex: 0 }} />
                     <div style={{ position: 'absolute', top: '40px', left: '120px', width: `${p * 100}%`, maxWidth: 'calc(100% - 240px)', height: '2px', background: 'var(--gold-primary)', boxShadow: '0 0 10px var(--gold-primary)', zIndex: 1, transition: 'width 0.1s linear' }} />
                     <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '16px', background: 'rgba(15,14,18,1)', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                          <MapPin size={24} color="#fff" />
                        </div>
                        <div style={{ color: '#fff', fontSize: '0.9rem' }}>BARUIPUR</div>
                     </div>
                     <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '16px', background: 'rgba(15,14,18,1)', border: p > 0.8 ? '1px solid var(--gold-primary)' : '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px', transition: 'all 0.3s' }}>
                          <MapPin size={24} color={p > 0.8 ? "var(--gold-primary)" : "rgba(255,255,255,0.3)"} />
                        </div>
                        <div style={{ color: '#fff', fontSize: '0.9rem' }}>KOLKATA</div>
                     </div>
                   </div>
                   <div style={{ marginTop: '60px', width: '100%', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', letterSpacing: '0.1em' }}>TRANSFER STATUS LOG</div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: p > 0.3 ? 1 : 0, transition: 'opacity 0.3s' }}>
                       <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffbd2e' }} />
                       <div style={{ color: '#fff', fontSize: '0.9rem' }}>Transfer #TR-992 Created</div>
                     </div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: p > 0.6 ? 1 : 0, transition: 'opacity 0.3s' }}>
                       <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#3b82f6' }} />
                       <div style={{ color: '#fff', fontSize: '0.9rem' }}>In Transit</div>
                     </div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: p > 0.9 ? 1 : 0, transition: 'opacity 0.3s' }}>
                       <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f' }} />
                       <div style={{ color: '#27c93f', fontSize: '0.9rem' }}>Received at Kolkata</div>
                     </div>
                   </div>
                </div>
               );
            })()}
          </MacWindow>

          {/* STAGE 5: BOOKING */}
          <MacWindow title="Booking & Advance" index={4} active={activeWindow === 4} onVisibilityChange={handleVisibilityChange}>
            {(() => {
               const p = useLoopingProgress(activeWindow === 4, 3000);
               return (
                <div style={{ display: 'flex', gap: '24px', padding: '20px 0' }}>
                  <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '24px' }}>
                    <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginBottom: '16px', letterSpacing: '0.1em' }}>CUSTOMER ORDER</div>
                    <div style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', borderLeft: '2px solid var(--gold-primary)' }}>
                      <div style={{ color: '#fff', fontSize: '1rem', marginBottom: '8px' }}>"I want to book this necklace design."</div>
                    </div>
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '24px', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginBottom: '16px', letterSpacing: '0.1em' }}>BOOKING CREATED</div>
                      <div style={{ 
                        position: 'absolute', top: '50%', left: '50%', transform: `translate(-50%, -50%) rotate(-15deg) scale(${p > 0.6 ? 1 : 2})`,
                        color: '#27c93f', border: '3px solid #27c93f', padding: '8px 16px', fontSize: '1.2rem', fontWeight: 800, letterSpacing: '0.2em',
                        opacity: p > 0.6 ? 1 : 0, transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                      }}>
                        ADVANCE RECEIVED ✓
                      </div>
                    </div>
                  </div>
                </div>
               );
            })()}
          </MacWindow>

          {/* STAGE 6: RETURNS */}
          <MacWindow title="Returns & Exchange" index={5} active={activeWindow === 5} onVisibilityChange={handleVisibilityChange}>
            {(() => {
               const p = useLoopingProgress(activeWindow === 5, 4000);
               return (
                <div style={{ display: 'flex', flexDirection: 'column', padding: '20px 0' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1 }}>
                     <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '24px', textAlign: 'center' }}>
                        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginBottom: '20px' }}>OLD RING</div>
                        <div style={{ opacity: p > 0.3 ? 1 : 0, transition: 'opacity 0.3s' }}>
                          <div style={{ color: '#27c93f', fontSize: '0.8rem', marginBottom: '8px' }}>✓ Match found</div>
                          <div style={{ color: 'var(--gold-primary)', fontSize: '1.2rem' }}>+ ₹ 1,08,025</div>
                        </div>
                     </div>
                     <ArrowRightLeft size={24} color={p > 0.6 ? "var(--gold-primary)" : "rgba(255,255,255,0.2)"} style={{ transition: 'color 0.3s' }} />
                     <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '24px', textAlign: 'center' }}>
                        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginBottom: '20px' }}>NEW PURCHASE</div>
                        <div style={{ opacity: p > 0.6 ? 1 : 0, transition: 'opacity 0.3s' }}>
                          <div style={{ color: '#fff', fontSize: '1rem', marginBottom: '8px' }}>New Necklace</div>
                          <div style={{ color: '#ff5f56', fontSize: '1.2rem' }}>- ₹ 2,15,000</div>
                        </div>
                     </div>
                   </div>
                   <div style={{ marginTop: '20px', background: p > 0.8 ? 'var(--gold-primary)' : 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.4s' }}>
                     <div style={{ color: p > 0.8 ? '#000' : 'rgba(255,255,255,0.5)', fontSize: '0.9rem', fontWeight: p > 0.8 ? 600 : 400 }}>NET DIFFERENCE (TO PAY)</div>
                     <div style={{ color: p > 0.8 ? '#000' : '#fff', fontSize: '1.5rem', fontWeight: 600, transition: 'color 0.3s' }}>
                       {p > 0.8 ? '₹ 1,06,975' : 'Calculating...'}
                     </div>
                   </div>
                </div>
               );
            })()}
          </MacWindow>

          {/* STAGE 7: AI */}
          <MacWindow title="Moual AI Assistant" index={6} active={activeWindow === 6} onVisibilityChange={handleVisibilityChange}>
            {(() => {
               const p = useLoopingProgress(activeWindow === 6, 4000);
               return (
                <div style={{ display: 'flex', flex: 1, gap: '20px', padding: '20px 0' }}>
                 <div style={{ flex: 2, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ alignSelf: 'flex-end', background: 'rgba(212,168,83,0.1)', padding: '12px 16px', borderRadius: '12px 12px 0 12px', color: '#fff', fontSize: '0.9rem' }}>
                      How much 22K gold do we have in the store right now?
                    </div>
                    <div style={{ alignSelf: 'flex-start', background: 'rgba(0,0,0,0.3)', padding: '12px 16px', borderRadius: '12px 12px 12px 0', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', opacity: p > 0.4 ? 1 : 0, transform: `translateY(${p > 0.4 ? 0 : 10}px)`, transition: 'all 0.4s' }}>
                      <div style={{ color: '#3b82f6', fontSize: '0.7rem', marginBottom: '4px' }}>MOUAL AI</div>
                      Current 22K Vault Inventory is <strong style={{ color: '#fff' }}>1,248.60g</strong> across all branches.
                    </div>
                 </div>
                 <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                   <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 2s infinite' }}>
                      <div style={{ width: '80px', height: '80px', borderRadius: '50%', border: '1px dashed rgba(59,130,246,0.5)', animation: 'spin 10s linear infinite' }} />
                   </div>
                 </div>
               </div>
               );
            })()}
          </MacWindow>

        </div>
      </div>

      {/* FINAL CTA Overlay Triggered by end of page */}
      {globalProgress > 0.98 && (
        <div style={{
            position: 'fixed',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(5, 5, 7, 0.95)',
            zIndex: 100,
            animation: 'fadeIn 0.5s ease forwards',
            backdropFilter: 'blur(10px)'
        }}>
            <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                color: '#fff',
                fontWeight: 300,
                marginBottom: '40px',
                textAlign: 'center',
                letterSpacing: '0.05em'
            }}>
                Your entire jewellery business,<br/>
                <span style={{ color: 'var(--gold-primary)' }}>connected by Moual.</span>
            </h2>
            <button 
                onClick={onOpenDemo}
                style={{
                padding: '20px 48px',
                background: 'var(--gold-primary)',
                color: '#000',
                border: 'none',
                borderRadius: '40px',
                fontSize: '1.1rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                cursor: 'pointer',
                boxShadow: '0 10px 40px rgba(212, 168, 83, 0.4)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                textTransform: 'uppercase'
            }}>
                Book A Demo
            </button>
        </div>
      )}

      <style jsx global>{`
        @keyframes pulse {
          0% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(0.95); opacity: 0.5; }
        }
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
