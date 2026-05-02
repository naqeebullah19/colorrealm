'use client';
import Link from 'next/link';
import type { Tool } from '@/config/tools';

const ICONS: Record<string,string> = {
  'color-picker':'🎨','palette-generator':'🎭','gradient-generator':'🌈','color-scheme-generator':'🖼',
  'box-shadow-generator':'🌫','color-blend':'🔀','random-color-generator':'🎲','tailwind-shade-generator':'🌊',
  'hex-to-rgb':'🔄','hex-to-hsl':'🔄','rgb-to-hsl':'🔄','opacity-previewer':'💧',
  'contrast-checker':'♿','color-palette-extractor':'📸','image-color-picker':'🔬','text-color-preview':'📝','color-blindness-simulator':'👁',
};

const CAT_COLORS: Record<string,{bg:string;color:string}> = {
  generator: { bg:'#FDF1EE', color:'#C23B22' },
  converter: { bg:'#EEF2FD', color:'#2E5BE0' },
  analyzer:  { bg:'#EDFAF3', color:'#1A7A4A' },
  simulator: { bg:'#FFF8E7', color:'#8A6000' },
};

export function ToolCard({ tool }: { tool: Tool }) {
  const cat = CAT_COLORS[tool.category] || CAT_COLORS.generator;
  return (
    <Link href={`/tools/${tool.slug}`} style={{ textDecoration:'none' }} aria-label={`${tool.name}: ${tool.description}`}>
      <article style={{ background:'var(--bg-card)', border:'1.5px solid var(--border)', borderRadius:'var(--radius-lg)', padding:20, display:'flex', flexDirection:'column', gap:12, height:'100%', cursor:'pointer', transition:'border-color 0.15s, box-shadow 0.15s, transform 0.15s' }}
        onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor='var(--brand-mid)'; el.style.boxShadow='var(--shadow)'; el.style.transform='translateY(-2px)'; }}
        onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor='var(--border)'; el.style.boxShadow='none'; el.style.transform='translateY(0)'; }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div style={{ width:40, height:40, borderRadius:'var(--radius)', background:cat.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }} aria-hidden="true">
            {ICONS[tool.slug] || '🛠'}
          </div>
          <div style={{ display:'flex', gap:6, alignItems:'center' }}>
            {tool.badge && (
              <span className={`badge ${tool.badge==='new'?'badge-success':'badge-brand'}`}>
                {tool.badge==='new'?'New':'Popular'}
              </span>
            )}
            <span className="badge badge-muted" style={{ background:cat.bg, color:cat.color }}>{tool.category}</span>
          </div>
        </div>
        <div>
          <h3 style={{ fontFamily:'Inter', fontSize:14, fontWeight:700, color:'var(--ink)', marginBottom:5, letterSpacing:'-0.01em' }}>{tool.name}</h3>
          <p style={{ fontSize:12.5, color:'var(--ink-3)', lineHeight:1.55 }}>{tool.description}</p>
        </div>
        <div style={{ marginTop:'auto', display:'flex', alignItems:'center', gap:4, fontSize:12, fontWeight:600, color:'var(--brand)' }}>
          Open tool <span style={{ fontSize:14 }}>→</span>
        </div>
      </article>
    </Link>
  );
}
