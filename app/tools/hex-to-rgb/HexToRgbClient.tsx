'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { hexToRgb, hexToHsl, hexToHsv, hexToCmyk, hexToOklch, rgbToCss, hslToCss } from '@/lib/colors/conversions';
import { isValidHex, normalizeHexInput } from '@/lib/utils/validation';
import { getNearestColorName } from '@/lib/colors/colorNames';
import Link from 'next/link';

const COMMON = [
  { name:'White', hex:'#F8F8F6' }, { name:'Near Black', hex:'#1A1A1A' },
  { name:'Coral', hex:'#E8533A' }, { name:'Ocean', hex:'#2A9D8F' },
  { name:'Amber', hex:'#E9C46A' }, { name:'Slate', hex:'#64748B' },
  { name:'Rose', hex:'#E07AA0' }, { name:'Sage', hex:'#87A878' },
];

export function HexToRgbClient() {
  const [hex, setHex] = useState('#E8533A');
  const [input, setInput] = useState('#E8533A');
  const valid = isValidHex(hex);

  const rgb = valid ? hexToRgb(hex) : { r:232, g:83, b:58 };
  const hsl = valid ? hexToHsl(hex) : { h:10, s:76, l:57 };
  const hsv = valid ? hexToHsv(hex) : { h:10, s:75, v:91 };
  const cmyk = valid ? hexToCmyk(hex) : { c:0, m:64, y:75, k:9 };
  const oklch = valid ? hexToOklch(hex) : { l:0, c:0, h:0 };
  const name = valid ? getNearestColorName(hex) : '';

  const handle = (v: string) => { setInput(v); const n = normalizeHexInput(v); if (isValidHex(n)) setHex(n); };

  const outputs = [
    { label:'HEX', value:hex.toUpperCase(), desc:'Hexadecimal' },
    { label:'RGB', value:rgbToCss(rgb), desc:'Red, Green, Blue' },
    { label:'RGBA', value:`rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)`, desc:'With alpha channel' },
    { label:'HSL', value:hslToCss(hsl), desc:'Hue, Saturation, Lightness' },
    { label:'HSV', value:`hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`, desc:'Hue, Saturation, Value' },
    { label:'CMYK', value:`cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`, desc:'Print format' },
    { label:'OKLCH', value:`oklch(${oklch.l}% ${oklch.c} ${oklch.h})`, desc:'Modern perceptual' },
    { label:'CSS Var', value:`--color: ${hex};`, desc:'CSS custom property' },
  ];

  return (
    <ToolLayout title="HEX to RGB Converter" description="Convert any HEX color to RGB, HSL, CMYK, and more. All formats updated instantly."
      toolSlug="hex-to-rgb"
      seoContent={
        <>
          <h2 style={{ fontSize:16, fontWeight:700, color:'var(--ink)', marginBottom:10 }}>How HEX to RGB Conversion Works</h2>
          <p style={{ marginBottom:12 }}>Each HEX color is made of three 2-character pairs representing Red, Green, and Blue channels in base-16. Convert each pair to base-10 to get your RGB values. For example, #E8533A → R:232 G:83 B:58.</p>
          <p>Related tools: <Link href="/tools/hex-to-hsl" style={{ color:'var(--brand)' }}>Hex to HSL</Link> · <Link href="/tools/contrast-checker" style={{ color:'var(--brand)' }}>WCAG Contrast Checker</Link></p>
        </>
      }>

      <div style={{ padding:'28px', maxWidth:960, display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>

        {/* Input card */}
        <div className="card" style={{ padding:24 }}>
          <div className="section-label" style={{ marginBottom:14 }}>Input Color</div>

          {/* Color preview + input */}
          <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:20 }}>
            <div style={{ position:'relative', flexShrink:0 }}>
              <input type="color" value={valid?hex:'#E8533A'} onChange={e=>{setHex(e.target.value);setInput(e.target.value);}}
                aria-label="Color picker" style={{ width:52, height:52, borderRadius:'var(--radius)', cursor:'pointer' }} />
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', gap:0, border:'1.5px solid var(--border-md)', borderRadius:'var(--radius)', overflow:'hidden', background:'var(--bg-card)' }}>
                <span style={{ padding:'10px 12px', background:'var(--bg-subtle)', borderRight:'1.5px solid var(--border-md)', fontSize:15, color:'var(--ink-3)', fontWeight:600, fontFamily:'monospace' }}>#</span>
                <input type="text" value={input.replace('#','')} onChange={e=>handle('#'+e.target.value)}
                  className="input-mono"
                  aria-label="HEX color value"
                  style={{ border:'none', outline:'none', padding:'10px 12px', flex:1, fontSize:18, fontWeight:500, letterSpacing:'0.05em', textTransform:'uppercase', background:'transparent', color:'var(--ink)' }} />
              </div>
            </div>
          </div>

          {/* Large preview swatch */}
          <div style={{ width:'100%', height:140, borderRadius:'var(--radius-lg)', background:valid?hex:'#E8533A', boxShadow:'var(--shadow)', marginBottom:16, transition:'background 0.15s' }}
            role="img" aria-label={`Color preview for ${hex}`} />

          {name && <p style={{ fontSize:12, color:'var(--ink-4)', textAlign:'center' }}>Closest named color: <strong style={{ color:'var(--ink-3)' }}>{name}</strong></p>}

          {/* Channels */}
          <div style={{ marginTop:20, display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10 }}>
            {[{ label:'R', value:rgb.r, pct:(rgb.r/255)*100, color:'#E05A5A' },{ label:'G', value:rgb.g, pct:(rgb.g/255)*100, color:'#5AAF6E' },{ label:'B', value:rgb.b, pct:(rgb.b/255)*100, color:'#5A8FE0' }].map(({ label, value, pct, color }) => (
              <div key={label} style={{ background:'var(--bg)', borderRadius:'var(--radius)', padding:'12px', textAlign:'center', border:'1.5px solid var(--border)' }}>
                <div style={{ fontSize:11, fontWeight:700, color, marginBottom:4 }}>{label}</div>
                <div style={{ fontSize:20, fontWeight:700, color:'var(--ink)', fontFamily:'JetBrains Mono, monospace', marginBottom:8 }}>{value}</div>
                <div style={{ height:3, borderRadius:99, background:'var(--border)', overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${pct}%`, background:color, borderRadius:99 }} />
                </div>
              </div>
            ))}
          </div>

          {/* Quick swatches */}
          <div style={{ marginTop:20 }}>
            <div className="section-label" style={{ marginBottom:10 }}>Quick Select</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:6 }}>
              {COMMON.map(({ name:n, hex:h }) => (
                <button key={n} onClick={() => { setHex(h); setInput(h); }} title={`${n}: ${h}`} aria-label={`Select ${n}`}
                  style={{ height:36, borderRadius:'var(--radius-sm)', background:h, border:'1.5px solid rgba(0,0,0,0.06)', cursor:'pointer', transition:'transform 0.1s, box-shadow 0.1s', fontSize:10, fontWeight:600, color:hexToHsl(h).l>55?'rgba(0,0,0,0.6)':'rgba(255,255,255,0.85)' }}
                  onMouseEnter={e=>(e.currentTarget.style.transform='scale(1.05)')}
                  onMouseLeave={e=>(e.currentTarget.style.transform='scale(1)')}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Outputs card */}
        <div className="card" style={{ padding:24 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
            <div className="section-label">All Formats</div>
            <CopyButton value={outputs.map(o=>`${o.label}: ${o.value}`).join('\n')} label="Copy All" size="sm" />
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {outputs.map(({ label, value, desc }) => (
              <div key={label} className="output-row">
                <div style={{ width:54, flexShrink:0 }}>
                  <div style={{ fontSize:10, fontWeight:700, color:'var(--brand)', textTransform:'uppercase', letterSpacing:'0.04em' }}>{label}</div>
                  <div style={{ fontSize:10, color:'var(--ink-4)' }}>{desc}</div>
                </div>
                <code className="mono" style={{ flex:1, fontSize:12, color:'var(--ink-2)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{value}</code>
                <CopyButton value={value} size="sm" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
