'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Palette } from 'lucide-react';

const NAV = [
  { href: '/', label: 'Tools' },
  { href: '/?cat=generator', label: 'Generators' },
  { href: '/?cat=converter', label: 'Converters' },
  { href: '/?cat=analyzer', label: 'Analyzers' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      style={{
        position: 'sticky', top: 0, zIndex: 50,
        height: 'var(--nav-h)',
        background: 'rgba(246,246,244,0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1.5px solid var(--border)',
        display: 'flex', alignItems: 'center',
        padding: '0 24px',
        gap: 32,
      }}
    >
      {/* Logo */}
      <Link href="/" aria-label="Color Realm home" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}>
        <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 6px rgba(232,83,58,0.35)' }}>
          <Palette size={17} color="#fff" strokeWidth={2.2} />
        </div>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.02em' }}>
          Color<span style={{ color: 'var(--brand)' }}>Realm</span>
        </span>
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex" style={{ display: 'flex', gap: 4, flex: 1 }}>
        {NAV.map(({ href, label }) => {
          const active = path === href || (href !== '/' && path.startsWith(href));
          return (
            <Link key={href} href={href} className={`nav-item ${active ? 'active' : ''}`}>
              {label}
            </Link>
          );
        })}
      </div>

      {/* Right side */}
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center' }}>
        <Link href="/tools/palette-generator" className="btn btn-primary btn-sm hidden md:inline-flex" style={{ gap: 6 }}>
          <Palette size={14} strokeWidth={2.4} />
          New Palette
        </Link>
        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="md:hidden btn btn-ghost btn-sm"
          style={{ padding: '7px' }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ position: 'absolute', top: 'var(--nav-h)', left: 0, right: 0, background: 'var(--bg-card)', borderBottom: '1.5px solid var(--border)', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 4, zIndex: 60 }}>
          {NAV.map(({ href, label }) => (
            <Link key={href} href={href} className="nav-item" onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} />
          <Link href="/tools/palette-generator" className="btn btn-primary" onClick={() => setOpen(false)}>New Palette</Link>
        </div>
      )}
    </nav>
  );
}
