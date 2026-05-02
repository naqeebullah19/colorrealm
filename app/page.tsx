'use client';
import { useState, useMemo } from 'react';
import { Search, Sparkles, Zap, Shield } from 'lucide-react';
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from '@/config/tools';
import { ToolCard } from '@/components/ui/ToolCard';
import Link from 'next/link';

const CAT_COUNT = TOOL_CATEGORIES.reduce((a,c) => ({ ...a, [c]: c==='all'?TOOLS.length:TOOLS.filter(t=>t.category===c).length }), {} as Record<string,number>);
const PALETTE_DEMO = ['#E8533A','#F4A261','#E9C46A','#2A9D8F','#264653'];

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState<ToolCategory>('all');

  const filtered = useMemo(() =>
    TOOLS.filter(t =>
      (cat==='all' || t.category===cat) &&
      (t.name.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase()))
    ), [search, cat]);

  const sections = [
    { title:'Color Generators', ids:['color-picker','palette-generator','random-color-generator','image-color-picker'] },
    { title:'CSS Utilities', ids:['gradient-generator','box-shadow-generator','tailwind-shade-generator','color-blend','color-scheme-generator'] },
    { title:'Converters', ids:['hex-to-rgb','hex-to-hsl','rgb-to-hsl','opacity-previewer'] },
    { title:'Accessibility & Analysis', ids:['contrast-checker','color-palette-extractor','color-blindness-simulator','text-color-preview'] },
  ];

  return (
    <div>
      {/* Hero */}
      <section aria-labelledby="hero-heading" style={{ background:'var(--bg-card)', borderBottom:'1.5px solid var(--border)', padding:'72px 24px 60px' }}>
        <div style={{ maxWidth:960, margin:'0 auto', textAlign:'center' }}>
          {/* Demo palette */}
          <div style={{ display:'flex', justifyContent:'center', gap:8, marginBottom:32 }}>
            {PALETTE_DEMO.map((c,i) => (
              <div key={i} style={{ width:clampPx(44,52,i), height:clampPx(44,52,i), borderRadius:'var(--radius-lg)', background:c, boxShadow:'0 3px 10px rgba(0,0,0,0.1)', transform:`rotate(${(i-2)*4}deg)`, transition:'transform 0.2s' }} aria-hidden="true" />
            ))}
          </div>

          <h1 id="hero-heading" style={{ fontFamily:'Inter', fontSize:'clamp(32px,5vw,56px)', fontWeight:900, color:'var(--ink)', letterSpacing:'-0.04em', lineHeight:1.08, marginBottom:18 }}>
            The Color Toolkit<br />
            <span style={{ color:'var(--brand)' }}>Designers Love</span>
          </h1>
          <p style={{ fontSize:'clamp(15px,2vw,18px)', color:'var(--ink-3)', maxWidth:520, margin:'0 auto 36px', lineHeight:1.65 }}>
            {TOOLS.length} free tools for color palettes, conversions, accessibility checks, and more. No signup, no limits.
          </p>

          {/* Search */}
          <div style={{ maxWidth:440, margin:'0 auto', position:'relative' }}>
            <Search size={16} style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'var(--ink-4)', pointerEvents:'none' }} />
            <input
              type="search" placeholder="Search color tools…" value={search} onChange={e => setSearch(e.target.value)}
              aria-label="Search color tools"
              className="input"
              style={{ paddingLeft:40, fontSize:15, height:48, borderRadius:'var(--radius-lg)', boxShadow:'var(--shadow)' }}
            />
          </div>

          {/* Stats */}
          <div style={{ display:'flex', justifyContent:'center', gap:36, marginTop:40, flexWrap:'wrap' }}>
            {[
              { icon:<Zap size={15}/>, label:`${TOOLS.length} Free Tools` },
              { icon:<Shield size={15}/>, label:'No Login Required' },
              { icon:<Sparkles size={15}/>, label:'Instant Results' },
            ].map(({icon,label}) => (
              <div key={label} style={{ display:'flex', alignItems:'center', gap:7, fontSize:13, fontWeight:500, color:'var(--ink-3)' }}>
                <span style={{ color:'var(--brand)' }}>{icon}</span>
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category filter */}
      <div role="tablist" aria-label="Filter by category" style={{ background:'var(--bg-card)', borderBottom:'1.5px solid var(--border)', padding:'0 24px', display:'flex', gap:4, overflowX:'auto', position:'sticky', top:'var(--nav-h)', zIndex:30 }}>
        {TOOL_CATEGORIES.map(c => (
          <button key={c} role="tab" aria-selected={cat===c} onClick={() => setCat(c)}
            style={{ padding:'13px 16px', background:'none', border:'none', borderBottom:`2.5px solid ${cat===c?'var(--brand)':'transparent'}`, fontSize:13, fontWeight:600, color:cat===c?'var(--brand)':'var(--ink-3)', cursor:'pointer', whiteSpace:'nowrap', transition:'color 0.12s', textTransform:'capitalize' }}>
            {c} <span style={{ fontSize:11, fontWeight:400, opacity:0.7 }}>({CAT_COUNT[c]})</span>
          </button>
        ))}
      </div>

      {/* Tool grid */}
      <main aria-label="Color tools" style={{ maxWidth:1200, margin:'0 auto', padding:'40px 24px 64px' }}>

        {/* Search / filtered results */}
        {(search || cat !== 'all') && (
          <>
            <div style={{ marginBottom:24, display:'flex', alignItems:'center', gap:12 }}>
              <p style={{ fontSize:14, color:'var(--ink-3)' }}>
                <strong style={{ color:'var(--ink)', fontWeight:700 }}>{filtered.length}</strong> tool{filtered.length!==1?'s':''} found
                {search && <> for "<strong style={{ color:'var(--ink)' }}>{search}</strong>"</>}
              </p>
              {(search || cat!=='all') && (
                <button onClick={() => { setSearch(''); setCat('all'); }} className="btn btn-ghost btn-sm" style={{ fontSize:12 }}>Clear filters</button>
              )}
            </div>
            {filtered.length===0 ? (
              <div style={{ textAlign:'center', padding:'80px 0' }}>
                <div style={{ fontSize:40, marginBottom:16 }}>🎨</div>
                <h2 style={{ fontSize:18, fontWeight:700, color:'var(--ink)', marginBottom:8 }}>No tools found</h2>
                <p style={{ color:'var(--ink-3)', fontSize:14 }}>Try a different search term or category</p>
              </div>
            ) : (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:16 }}>
                {filtered.map(t => <ToolCard key={t.id} tool={t} />)}
              </div>
            )}
          </>
        )}

        {/* Grouped sections */}
        {!search && cat==='all' && (
          <div style={{ display:'flex', flexDirection:'column', gap:48 }}>
            {sections.map(({ title, ids }) => {
              const tools = TOOLS.filter(t => ids.includes(t.id));
              return (
                <section key={title} aria-labelledby={`section-${title}`}>
                  <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:20 }}>
                    <h2 id={`section-${title}`} style={{ fontFamily:'Inter', fontSize:18, fontWeight:800, color:'var(--ink)', letterSpacing:'-0.02em' }}>{title}</h2>
                    <div style={{ flex:1, height:1.5, background:'var(--border)' }} />
                  </div>
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:16 }}>
                    {tools.map(t => <ToolCard key={t.id} tool={t} />)}
                  </div>
                </section>
              );
            })}

            {/* Why ColorRealm */}
            <section aria-labelledby="why-heading" style={{ background:'var(--bg-card)', border:'1.5px solid var(--border)', borderRadius:'var(--radius-xl)', padding:'40px 36px', display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:32 }} className="hidden md:grid">
              <div style={{ gridColumn:'1/-1', marginBottom:8 }}>
                <h2 id="why-heading" style={{ fontFamily:'Inter', fontSize:22, fontWeight:800, color:'var(--ink)', letterSpacing:'-0.02em', marginBottom:8 }}>Why Color Realm?</h2>
                <p style={{ color:'var(--ink-3)', fontSize:14 }}>Everything you need to work with color professionally, in one place.</p>
              </div>
              {[
                { title:'Free Forever', desc:'Every tool is completely free. No account, no premium tier, no usage caps. Just open and use.' },
                { title:'WCAG Accessibility', desc:'Our contrast checker follows WCAG 2.1 AA and AAA standards to help you build inclusive interfaces.' },
                { title:'Zero Tracking', desc:"Your color data stays in your browser. We don't collect, store, or sell anything." },
              ].map(({ title, desc }) => (
                <div key={title}>
                  <h3 style={{ fontSize:14, fontWeight:700, color:'var(--ink)', marginBottom:6 }}>{title}</h3>
                  <p style={{ fontSize:13, color:'var(--ink-3)', lineHeight:1.65 }}>{desc}</p>
                </div>
              ))}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

function clampPx(min: number, max: number, i: number) {
  const mid = Math.floor((min+max)/2);
  return i===2?max:i===1||i===3?mid:min;
}
