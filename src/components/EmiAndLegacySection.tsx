import React, { useMemo, useState } from 'react';
import { Calculator, CheckCircle2 } from 'lucide-react';
import { DELIVERED_LANDMARKS } from '../data/projects';

export const EmiAndLegacySection: React.FC = () => {
  const [propertyPriceLakhs, setPropertyPriceLakhs] = useState(185); // ₹1.85 Cr default
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const metrics = useMemo(() => {
    const price = propertyPriceLakhs * 100000;
    const downPayment = price * (downPaymentPct / 100);
    const loanAmount = price - downPayment;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;
    const emi =
      monthlyRate > 0
        ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1)
        : loanAmount / months;
    const stampDuty = price * 0.06; // Pune 6% stamp duty estimate

    return {
      priceCr: (propertyPriceLakhs / 100).toFixed(2),
      downPaymentLakhs: (downPayment / 100000).toFixed(1),
      loanAmountCr: (loanAmount / 10000000).toFixed(2),
      monthlyEmi: Math.round(emi).toLocaleString('en-IN'),
      stampDutyLakhs: (stampDuty / 100000).toFixed(1),
    };
  }, [propertyPriceLakhs, downPaymentPct, interestRate, tenureYears]);

  return (
    <section
      style={{
        padding: 'clamp(4.5rem, 8vw, 7rem) 0',
        backgroundColor: 'var(--bg-elevated)',
        borderBottom: '1px solid var(--accent-bronze-border)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 0.95fr)',
            gap: '3.5rem',
            alignItems: 'start',
          }}
          className="emi-legacy-grid"
        >
          {/* Left: Private Wealth & EMI Estimator */}
          <div
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--accent-bronze-border)',
              padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
            }}
          >
            <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-bronze)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              <Calculator size={13} style={{ display: 'inline', marginRight: '6px' }} />
              Private Wealth &amp; EMI Planner
            </div>
            <h3 className="font-serif" style={{ fontSize: '2rem', fontWeight: 500, marginBottom: '1.75rem' }}>
              Estimate Your Monthly Outflow
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '0.4rem' }}>
                  <span>Residence / Asset Value</span>
                  <strong className="font-mono" style={{ color: 'var(--accent-bronze-light)' }}>₹{metrics.priceCr} Cr</strong>
                </div>
                <input
                  type="range"
                  min={55}
                  max={800}
                  step={5}
                  value={propertyPriceLakhs}
                  onChange={(e) => setPropertyPriceLakhs(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#9A7036' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '0.4rem' }}>
                  <span>Down Payment ({downPaymentPct}%)</span>
                  <strong className="font-mono" style={{ color: 'var(--accent-bronze-light)' }}>₹{metrics.downPaymentLakhs} L</strong>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#9A7036' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                    <span>Interest Rate</span>
                    <strong className="font-mono">{interestRate}%</strong>
                  </div>
                  <input
                    type="range"
                    min={7.5}
                    max={11}
                    step={0.1}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#9A7036' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                    <span>Tenure</span>
                    <strong className="font-mono">{tenureYears} Yrs</strong>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#9A7036' }}
                  />
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '0.85rem',
                padding: '1.15rem',
                backgroundColor: 'var(--bg-obsidian)',
                border: '1px solid var(--accent-bronze-border)',
              }}
            >
              <div>
                <div className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Monthly EMI</div>
                <div className="font-serif" style={{ fontSize: '1.55rem', fontWeight: 600, color: 'var(--accent-bronze-light)' }}>
                  ₹{metrics.monthlyEmi}
                </div>
              </div>
              <div>
                <div className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Loan Principal</div>
                <div className="font-mono" style={{ fontSize: '1.05rem', fontWeight: 600, marginTop: '0.3rem' }}>
                  ₹{metrics.loanAmountCr} Cr
                </div>
              </div>
              <div>
                <div className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Est. Stamp Duty (6%)</div>
                <div className="font-mono" style={{ fontSize: '1.05rem', fontWeight: 600, marginTop: '0.3rem' }}>
                  ₹{metrics.stampDutyLakhs} L
                </div>
              </div>
            </div>
          </div>

          {/* Right: Delivered Legacy Showcase */}
          <div>
            <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-bronze)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Delivered Track Record · Since 1996
            </div>
            <h3 className="font-serif" style={{ fontSize: '2.2rem', fontWeight: 500, lineHeight: 1.1, marginBottom: '1.25rem' }}>
              12M+ Sq. Ft. Delivered On Time
            </h3>

            <div
              style={{
                border: '1px solid var(--accent-bronze-border)',
                overflow: 'hidden',
                marginBottom: '1.5rem',
                aspectRatio: '16 / 8',
              }}
            >
              <img
                src="/images/projects/completed-legacy.jpg"
                alt="ANP Corp Delivered Landmarks"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
              {DELIVERED_LANDMARKS.map((item) => (
                <div
                  key={item.name}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--accent-bronze-border)',
                    padding: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-bronze)', fontSize: '0.68rem' }} className="font-mono">
                    <CheckCircle2 size={12} /> {item.year}
                  </div>
                  <div style={{ fontSize: '0.96rem', fontWeight: 600, marginTop: '0.25rem' }}>{item.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-stone)' }}>{item.location} · {item.scale}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .emi-legacy-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
