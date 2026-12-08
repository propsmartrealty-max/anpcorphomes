import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/projects';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      style={{
        padding: 'clamp(4rem, 7vw, 6.5rem) 0',
        backgroundColor: 'var(--bg-obsidian)',
        borderBottom: '1px solid var(--accent-bronze-border)',
      }}
    >
      <div className="container" style={{ maxWidth: '960px' }}>
        <div style={{ marginBottom: '2.75rem' }}>
          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.72rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-bronze)',
              textTransform: 'uppercase',
              marginBottom: '0.65rem',
            }}
          >
            <HelpCircle size={13} />
            Buyer &amp; Investor Intelligence
          </div>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
              fontWeight: 500,
              lineHeight: 1.08,
            }}
          >
            Frequently Asked{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--accent-bronze-light)' }}>
              Questions
            </span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: isOpen
                    ? '1px solid var(--accent-bronze)'
                    : '1px solid var(--accent-bronze-border)',
                  transition: 'border-color 0.25s ease',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: 'var(--text-alabaster)',
                  }}
                >
                  <span
                    className="font-serif"
                    style={{ fontSize: '1.3rem', fontWeight: 500, lineHeight: 1.3 }}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    size={18}
                    style={{
                      color: 'var(--accent-bronze)',
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                    }}
                  />
                </button>
                {isOpen && (
                  <div
                    style={{
                      padding: '0 1.5rem 1.35rem',
                      color: 'var(--text-stone)',
                      fontSize: '0.94rem',
                      lineHeight: 1.72,
                      borderTop: '1px solid rgba(154, 112, 54, 0.12)',
                      paddingTop: '1rem',
                    }}
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
