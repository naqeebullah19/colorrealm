'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { getWcagResult } from '@/lib/colors/contrast';
import { CheckCircle, XCircle, ArrowLeftRight } from 'lucide-react';

const LEVELS = [
  { key:'aaNormalText' as const, label:'AA — Normal Text', req:'4.5:1', desc:'Body text, small labels' },
  { key:'aaLargeText' as const, label:'AA — Large Text', req:'3:1', desc:'Text ≥18pt or bold ≥14pt' },
  { key:'aaaNormalText' as const, label:'AAA — Normal Text', req:'7:1', desc:'Enhanced accessibility' },
  { key:'aaaLargeText' as const, label:'AAA — Large Text', req:'4.5:1', desc:'Enhanced large text' },
  { key:'uiComponents' as const, label:'UI Components', req:'3:1', desc:'Buttons, icons, inputs' },
];

export function ContrastCheckerClient() {
  const [fg, setFg] = useState('#1A1A1A');
  const [bg, setBg] = useState('#F6F6F4');
  const result = getWcagResult(fg, bg);

  const ratioColor = result.ratio>=7 ? '#1A7A4A' : result.ratio>=4.5 ? '#8A6000' : '#C23B22';
  const ratioLabel = result.ratio>=7 ? 'AAA' : result.ratio>=4.5 ? 'AA' : 'Fail';

  return (
    <ToolLayout title="Color Contrast Checker" description="Check WCAG 2.1 AA and AAA contrast ratios for text and UI accessibility compliance."
      toolSlug="contrast-checker"
      seoContent={<><h2 style={{ fontSize:15, fontWeight:700, color:'var(--ink)', marginBottom:8 }}>WCAG Contrast Requirements</h2><p>WCAG 2.1 requires 4.5:1 contrast for normal text (AA) and 7:1 for enhanced compliance (AAA). Large text (≥18pt) requires 3:1 for AA. Always check both text and background combinations before shipping.</p></>}>

      <div style={{ padding:28, display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, maxWidth:1000 }}>

        {/* Inputs */}
        <div className="card" style={{ padding:24, display:'flex', flexDirection:'column', gap:18 }}>
          <div className="section-label">Color Pair</div>
          {[
            { label:'Foreground (text)', value:fg, set:setFg, id:'fg-input' },
            { label:'Background', value:bg, set:setBg, id:'bg-input' },
          ].map(({ label, value, set, id }) => (
            <div key={id}>
              <label htmlFor={id} style={{ fontSize:13, fontWeight:600, color:'var(--ink-2)', display:'block', marginBottom:8 }}>{label}</label>
              <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                <input type="color" id={id} value={value} onChange={e=>set(e.target.value)} style={{ width:44, height:44, borderRadius:'var(--radius)', flexShrink:0 }} aria-label={label} />
                <input type="text" value={value} onChange={e=>set(e.target.value)} className="input input-mono" style={{ fontSize:15 }} />
                <CopyButton value={value} size="sm" />
              </div>
            </div>
          ))}
          <button onClick={() => { setFg(bg); setBg(fg); }} className="btn btn-secondary" style={{ gap:8 }}>
            <ArrowLeftRight size={14} /> Swap Colors
          </button>

          {/* Ratio display */}
          <div style={{ background:`rgba(${result.ratio>=4.5?'26,122,74':'194,59,34'},0.06)`, borderRadius:'var(--radius-lg)', padding:'20px', textAlign:'center', border:`1.5px solid rgba(${result.ratio>=4.5?'26,122,74':'194,59,34'},0.2)` }}>
            <div style={{ fontFamily:'Inter', fontSize:52, fontWeight:900, color:ratioColor, lineHeight:1, letterSpacing:'-0.04em', fontFeatureSettings:'"tnum" 1' }}>
              {result.ratio}<span style={{ fontSize:28 }}>:1</span>
            </div>
            <div style={{ fontSize:13, fontWeight:700, color:ratioColor, marginTop:6, textTransform:'uppercase', letterSpacing:'0.06em' }}>{ratioLabel} Compliance</div>
          </div>
        </div>

        {/* Preview + results */}
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          {/* Text preview */}
          <div className="card" style={{ overflow:'hidden' }}>
            <div style={{ background:bg, padding:'28px 24px', borderRadius:'var(--radius-lg) var(--radius-lg) 0 0', minHeight:180, display:'flex', flexDirection:'column', justifyContent:'center', gap:12, transition:'background 0.15s' }}
              role="img" aria-label={`Text preview: ${fg} on ${bg}`}>
              <div style={{ fontFamily:'Inter', fontSize:28, fontWeight:800, color:fg, letterSpacing:'-0.03em', lineHeight:1.1 }}>Display Heading</div>
              <p style={{ fontSize:15, color:fg, lineHeight:1.6, maxWidth:380 }}>Body text sample — the quick brown fox jumps over the lazy dog for testing readability.</p>
              <p style={{ fontSize:12, color:fg, opacity:0.7 }}>Small caption text · 12px</p>
            </div>
          </div>

          {/* WCAG checklist */}
          <div className="card" style={{ padding:16 }}>
            <div className="section-label" style={{ marginBottom:12 }}>WCAG 2.1 Audit</div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {LEVELS.map(({ key, label, req, desc }) => {
                const pass = result[key];
                return (
                  <div key={key} style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:'var(--radius)', background:pass?'#EDFAF3':'#FEF0EE', border:`1.5px solid ${pass?'#A8E6C3':'#F4BFB0'}` }}>
                    {pass ? <CheckCircle size={16} color="#1A7A4A" strokeWidth={2.5} /> : <XCircle size={16} color="#C23B22" strokeWidth={2.5} />}
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:12, fontWeight:700, color:pass?'#1A4A30':'#5A1A1A' }}>{label}</div>
                      <div style={{ fontSize:11, color:pass?'#2A6A48':'#8A3A2A', opacity:0.8 }}>{desc} · min {req}</div>
                    </div>
                    <span className={`badge ${pass?'badge-success':'badge-fail'}`} style={{ flexShrink:0 }}>{pass?'Pass':'Fail'}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
