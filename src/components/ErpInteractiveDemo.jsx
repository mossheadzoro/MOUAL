'use client';

import React, { useState } from 'react';
import { Calculator, Sparkles, RefreshCw, QrCode, ShieldCheck, Check, Radio, Award, ArrowUpRight } from 'lucide-react';

export default function ErpInteractiveDemo() {
  const [karat, setKarat] = useState(22);
  const [grossWeight, setGrossWeight] = useState(14.5);
  const [stoneWeight, setStoneWeight] = useState(0.85); // in grams
  const [mcxRate, setMcxRate] = useState(74580); // 24K per 10g
  const [wastagePercent, setWastagePercent] = useState(8.5); // %
  const [makingPerGram, setMakingPerGram] = useState(550); // Rs/g
  const [huid, setHuid] = useState('MO-916-8492');
  const [rfidScanning, setRfidScanning] = useState(false);
  const [rfidScannedCount, setRfidScannedCount] = useState(148);

  // Pure gold factor based on selected karat
  const purityFactor = karat === 24 ? 1.0 : karat === 22 ? 0.916 : karat === 18 ? 0.75 : 0.585;
  const netGoldWeight = Math.max(0, grossWeight - stoneWeight);
  const ratePerGram24k = mcxRate / 10;
  const ratePerGramSelected = ratePerGram24k * purityFactor;

  const baseGoldCost = netGoldWeight * ratePerGramSelected;
  const wastageCost = baseGoldCost * (wastagePercent / 100);
  const makingCharges = netGoldWeight * makingPerGram;
  const taxableAmount = baseGoldCost + wastageCost + makingCharges;
  const gstAmount = taxableAmount * 0.03; // 3% GST on jewellery
  const totalAmount = taxableAmount + gstAmount;

  const generateNewHuid = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let res = 'MO-';
    for (let i = 0; i < 6; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setHuid(res);
  };

  const handleSimulateRfidScan = () => {
    setRfidScanning(true);
    setTimeout(() => {
      setRfidScannedCount(Math.floor(140 + Math.random() * 20));
      setRfidScanning(false);
    }, 900);
  };

  return (
    <section
      id="interactive-demo"
      style={{
        position: 'relative',
        padding: '120px 24px',
        backgroundColor: '#050507',
        borderTop: '1px solid rgba(212, 168, 83, 0.2)',
        overflow: 'hidden',
      }}
    >
      <div 
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 168, 83, 0.08) 0%, transparent 70%)',
          filter: 'blur(90px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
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
            <Calculator size={14} color="var(--gold-primary)" />
            <span>Interactive Simulator</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
              fontWeight: 300,
              color: '#fff',
              marginBottom: '16px',
            }}
          >
            Experience the <span className="gold-text-gradient">Precision of Moual</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
            Test our automated Karat valuation, dynamic wastage formula, and instantaneous BIS hallmark invoice generation in real time.
          </p>
        </div>

        {/* 2 Column Interactive Studio */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '36px',
            alignItems: 'stretch',
          }}
        >
          {/* Controls Panel */}
          <div className="glass-panel" style={{ padding: '36px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#fff' }}>
                Item Parameters
              </h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', background: 'rgba(212, 168, 83, 0.12)', padding: '4px 10px', borderRadius: '20px', border: '1px solid rgba(212, 168, 83, 0.3)' }}>
                Live MCX Feed
              </span>
            </div>

            {/* Purity Selector */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--gold-light)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>
                Select Gold Karat Purity:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                {[24, 22, 18, 14].map((k) => (
                  <button
                    key={k}
                    onClick={() => setKarat(k)}
                    style={{
                      padding: '10px',
                      borderRadius: '10px',
                      background: karat === k ? 'var(--gold-gradient)' : 'rgba(255, 255, 255, 0.04)',
                      color: karat === k ? '#000' : '#FAF9F6',
                      fontWeight: karat === k ? 700 : 500,
                      border: karat === k ? 'none' : '1px solid rgba(212, 168, 83, 0.2)',
                      cursor: 'pointer',
                      fontSize: '0.88rem',
                      transition: 'all 0.2s',
                    }}
                  >
                    {k}K {k === 22 && '(916)'} {k === 18 && '(750)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Gross Weight Slider */}
            <div style={{ marginBottom: '22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Gross Weight:</span>
                <span style={{ fontWeight: 300, color: '#fff' }}>{grossWeight.toFixed(2)} grams</span>
              </div>
              <input
                type="range"
                min="1"
                max="60"
                step="0.1"
                value={grossWeight}
                onChange={(e) => setGrossWeight(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--gold-primary)', cursor: 'pointer' }}
              />
            </div>

            {/* Stone / Gemstone Deduction */}
            <div style={{ marginBottom: '22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Stone / Bead Weight:</span>
                <span style={{ fontWeight: 300, color: '#fff' }}>{stoneWeight.toFixed(2)} grams</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="0.05"
                value={stoneWeight}
                onChange={(e) => setStoneWeight(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--gold-primary)', cursor: 'pointer' }}
              />
            </div>

            {/* Wastage VA % */}
            <div style={{ marginBottom: '22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Value Addition / Wastage:</span>
                <span style={{ fontWeight: 300, color: '#fff' }}>{wastagePercent.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="25"
                step="0.5"
                value={wastagePercent}
                onChange={(e) => setWastagePercent(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--gold-primary)', cursor: 'pointer' }}
              />
            </div>

            {/* Making Charge per gram */}
            <div style={{ marginBottom: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Making Charges:</span>
                <span style={{ fontWeight: 300, color: '#fff' }}>₹{makingPerGram} / gram</span>
              </div>
              <input
                type="range"
                min="200"
                max="1200"
                step="25"
                value={makingPerGram}
                onChange={(e) => setMakingPerGram(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--gold-primary)', cursor: 'pointer' }}
              />
            </div>

            {/* Quick RFID Tray Simulator */}
            <div 
              style={{ 
                background: 'rgba(212, 168, 83, 0.05)', 
                border: '1px dashed rgba(212, 168, 83, 0.35)', 
                borderRadius: '12px', 
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Radio size={20} color="var(--gold-primary)" />
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 300, color: '#fff' }}>
                    Showroom RFID Tray Scanner
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {rfidScanning ? 'Scanning 2.4GHz UHF tags...' : `${rfidScannedCount} Rings Verified in Tray #04`}
                  </div>
                </div>
              </div>
              <button
                onClick={handleSimulateRfidScan}
                disabled={rfidScanning}
                style={{
                  background: 'rgba(212, 168, 83, 0.2)',
                  border: '1px solid var(--gold-primary)',
                  color: 'var(--gold-light)',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 300,
                  cursor: 'pointer',
                }}
              >
                {rfidScanning ? 'Scanning...' : 'Test 3s Scan'}
              </button>
            </div>
          </div>

          {/* Real-time Generated Luxury Invoice Preview */}
          <div 
            className="glass-panel" 
            style={{ 
              padding: '36px', 
              background: 'linear-gradient(145deg, rgba(16, 14, 20, 0.95), rgba(8, 7, 10, 0.98))',
              border: '1px solid rgba(212, 168, 83, 0.4)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.7)',
            }}
          >
            <div>
              {/* Invoice Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(212, 168, 83, 0.25)', paddingBottom: '16px', marginBottom: '22px' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 300, background: 'var(--gold-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    MOUAL TAX INVOICE
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    BIS 100% HALLMARK CERTIFIED • GST REG: 27AAAPM0000A1Z5
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div 
                    onClick={generateNewHuid}
                    style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: '5px',
                      background: 'rgba(16, 185, 129, 0.12)', 
                      border: '1px solid #10B981', 
                      padding: '4px 10px', 
                      borderRadius: '6px',
                      fontSize: '0.74rem',
                      color: '#10B981',
                      cursor: 'pointer',
                      fontWeight: 300
                    }}
                    title="Click to generate random 6-digit HUID"
                  >
                    <ShieldCheck size={13} />
                    <span>{huid}</span>
                  </div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--gold-light)', marginTop: '4px' }}>
                    Click to Re-verify HUID
                  </div>
                </div>
              </div>

              {/* Weight Breakdown */}
              <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.06)', marginBottom: '22px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', textAlign: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Gross Wt</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 300, color: '#fff', marginTop: '2px' }}>{grossWeight.toFixed(2)}g</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Stone Less</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 300, color: '#EF4444', marginTop: '2px' }}>-{stoneWeight.toFixed(2)}g</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Pure Gold Wt</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 300, color: 'var(--gold-light)', marginTop: '2px' }}>{netGoldWeight.toFixed(2)}g</div>
                  </div>
                </div>
              </div>

              {/* Line Item Table */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Gold Price ({karat}K @ ₹{(ratePerGramSelected).toFixed(0)}/g):</span>
                  <span style={{ fontWeight: 300, color: '#fff' }}>₹{baseGoldCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Wastage VA ({wastagePercent}%):</span>
                  <span style={{ fontWeight: 300, color: '#fff' }}>₹{wastageCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Making Charges (@ ₹{makingPerGram}/g):</span>
                  <span style={{ fontWeight: 300, color: '#fff' }}>₹{makingCharges.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>GST (3% Bullion / Jewellery):</span>
                  <span style={{ fontWeight: 300, color: '#fff' }}>₹{gstAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                </div>
              </div>
            </div>

            {/* Total Highlight */}
            <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid rgba(212, 168, 83, 0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '20px' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: 'var(--gold-light)', textTransform: 'uppercase' }}>
                    Total Showroom Billing:
                  </div>
                  <div style={{ fontSize: '2.3rem', fontWeight: 300, fontFamily: 'var(--font-serif)', color: '#fff', lineHeight: 1.1 }}>
                    ₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Check size={14} />
                    Auto-Hedged on MCX
                  </span>
                </div>
              </div>

              <a 
                href="#book-demo" 
                className="btn-gold-primary" 
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>Deploy Moual To Your Showroom</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
