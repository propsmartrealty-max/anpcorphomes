import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConcierge: () => void;
  onNavigateHome?: (sectionId?: string, cleanPath?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConcierge, onNavigateHome }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'New Launch', href: '/anp-new-launch-wakad/', section: 'spotlight' },
    { label: 'Ongoing Projects', href: '/ongoing-projects/', section: 'portfolio' },
    { label: 'Pune Corridors', href: '/pune-west-corridors/', section: 'corridors' },
    { label: 'Legacy & Ethos', href: '/anp-corp-legacy/', section: 'philosophy' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        backgroundColor: scrolled ? '#F5EFE6' : 'transparent',
        backdropFilter: scrolled ? 'none' : 'none',
        boxShadow: scrolled ? '0 4px 24px rgba(30, 26, 21, 0.08)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(154, 112, 54, 0.25)'
          : '1px solid rgba(154, 112, 54, 0.12)',
      }}
    >
      <div
        className="container"
        style={{
          height: '82px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Official Brand Logo + Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem',
            textDecoration: 'none',
            color: 'var(--text-alabaster)',
          }}
        >
          <div
            style={{
              backgroundColor: '#1E1A15',
              border: '1px solid var(--accent-bronze)',
              padding: '0.35rem 0.65rem',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <img
              src="/images/anp-logo.png"
              alt="ANP Corp Official Logo"
              style={{
                height: '30px',
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>
          <div style={{ borderLeft: '1px solid var(--accent-bronze-border)', paddingLeft: '0.85rem' }}>
            <div
              className="font-mono"
              style={{
                fontSize: '0.625rem',
                letterSpacing: '0.18em',
                color: 'var(--accent-bronze)',
                textTransform: 'uppercase',
                fontWeight: 600,
              }}
            >
              Pune · Since 1996
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2.5rem',
          }}
          className="desktop-nav"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome(item.section, item.href);
                }
              }}
              style={{
                color: 'var(--text-stone)',
                textDecoration: 'none',
                fontSize: '0.78rem',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                transition: 'color 0.25s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-bronze-light)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-stone)')}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={onOpenConcierge}
            className="btn-outline-bronze desktop-cta"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.72rem' }}
          >
            Private Viewing
            <ArrowUpRight size={14} />
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="mobile-menu-btn"
            style={{
              background: 'transparent',
              border: '1px solid var(--accent-bronze-border)',
              color: 'var(--text-alabaster)',
              padding: '0.5rem',
              cursor: 'pointer',
              display: 'none',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderTop: '1px solid var(--accent-bronze-border)',
            padding: '1.5rem 1.5rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                setMobileOpen(false);
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome(item.section, item.href);
                }
              }}
              style={{
                color: 'var(--text-alabaster)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenConcierge();
            }}
            className="btn-bronze"
            style={{ justifyContent: 'center', marginTop: '0.5rem' }}
          >
            Schedule Private Viewing
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav, .desktop-cta { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
};
