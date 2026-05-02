'use client';
import Link from 'next/link';
import { Palette } from 'lucide-react';
import { TOOLS } from '@/config/tools';

export function Footer() {
  const generators = TOOLS.filter(t => t.category === 'generator');
  const converters = TOOLS.filter(t => t.category === 'converter');
  const analyzers  = TOOLS.filter(t => ['analyzer','simulator'].includes(t.category));

  return (
    <footer style={{ borderTop: '1.5px solid var(--border)', background: 'var(--bg-card)', marginTop: 64 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 1fr 1fr', gap: 40 }} className="hidden md:grid">
          {/* Brand */}
          <div>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginBottom: 14 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Palette size={15} color="#fff" strokeWidth={2.2} />
              </div>
              <span style={{ fontFamily: 'Inter', fontSize: 15, fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.02em' }}>
                Color<span style={{ color: 'var(--brand)' }}>Realm</span>
              </span>
            </Link>
            <p style={{ fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.6 }}>
              Free professional color tools for designers and developers.
            </p>
          </div>

          {/* Generators */}
          <div>
            <div className="section-label" style={{ marginBottom: 14 }}>Generators</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {generators.map(t => (
                <Link key={t.id} href={`/tools/${t.slug}`} style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'none', transition: 'color 0.12s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--brand)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--ink-3)')}>
                  {t.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Converters */}
          <div>
            <div className="section-label" style={{ marginBottom: 14 }}>Converters</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {converters.map(t => (
                <Link key={t.id} href={`/tools/${t.slug}`} style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'none', transition: 'color 0.12s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--brand)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--ink-3)')}>
                  {t.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Analyzers */}
          <div>
            <div className="section-label" style={{ marginBottom: 14 }}>Analyzers</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {analyzers.map(t => (
                <Link key={t.id} href={`/tools/${t.slug}`} style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'none', transition: 'color 0.12s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--brand)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--ink-3)')}>
                  {t.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1.5px solid var(--border)', marginTop: 40, paddingTop: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 12, color: 'var(--ink-4)' }}>© {new Date().getFullYear()} ColorRealm — {TOOLS.length} free tools, no login required.</span>
          <span style={{ fontSize: 12, color: 'var(--ink-4)' }}>Built for designers and developers worldwide.</span>
        </div>
      </div>
    </footer>
  );
}
