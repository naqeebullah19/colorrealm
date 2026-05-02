'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { generateShadeScale, shadeScaleToTailwindConfig, shadeScaleToCssVars } from '@/lib/colors/shades';
import { hexToHsl } from '@/lib/colors/conversions';
import { downloadJson } from '@/lib/utils/download';
const KEYS=['50','100','200','300','400','500','600','700','800','900','950'];
export function TailwindShadeClient() {
  const [hex,setHex]=useState('#E8533A');const [name,setName]=useState('brand');
  const scale=generateShadeScale(hex);const tw=shadeScaleToTailwindConfig(scale,name);const css=shadeScaleToCssVars(scale,name);
  const json=Object.fromEntries(KEYS.map(k=>[`${name}-${k}`,scale[k]]));
  const getText=(h:string)=>hexToHsl(h).l>55?'rgba(0,0,0,0.7)':'rgba(255,255,255,0.9)';
  return (
    <ToolLayout title="Tailwind Shade Generator" description="Generate a complete 50–950 Tailwind CSS color scale from any base color. Copy as tailwind.config.js." toolSlug="tailwind-shade-generator"
      seoContent={<><p>Tailwind CSS uses a numeric shade scale from 50 (lightest) to 950 (darkest). Use semantic names like 'primary', 'brand', or 'accent' instead of color names so you can easily retheme your project later.</p></>}>
      <div style={{padding:28,display:'grid',gridTemplateColumns:'240px 1fr',gap:24,maxWidth:960}}>
        <div className="card" style={{padding:20,display:'flex',flexDirection:'column',gap:16}}>
          <div className="section-label">Configuration</div>
          <div>
            <label style={{fontSize:13,fontWeight:600,color:'var(--ink-2)',display:'block',marginBottom:8}}>Base Color</label>
            <div style={{display:'flex',gap:8}}>
              <input type="color" value={hex} onChange={e=>setHex(e.target.value)} style={{width:44,height:44,borderRadius:'var(--radius)',flexShrink:0}} aria-label="Base color"/>
              <input type="text" value={hex} onChange={e=>setHex(e.target.value)} className="input input-mono" style={{fontSize:14}}/>
            </div>
          </div>
          <div>
            <label htmlFor="tw-name" style={{fontSize:13,fontWeight:600,color:'var(--ink-2)',display:'block',marginBottom:8}}>Color Name</label>
            <input id="tw-name" type="text" value={name} onChange={e=>setName(e.target.value.replace(/\s/g,'-').toLowerCase())} className="input" placeholder="brand"/>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            <CopyButton value={tw} label="Copy tailwind.config.js" className="w-full"/>
            <CopyButton value={css} label="Copy CSS Variables" className="w-full"/>
            <button onClick={()=>downloadJson(json,`${name}-tokens.json`)} className="btn btn-secondary" style={{width:'100%',gap:8}}>↓ Download JSON Tokens</button>
          </div>
          <div style={{height:60,borderRadius:'var(--radius-lg)',background:hex,boxShadow:'var(--shadow-sm)'}} role="img" aria-label={`Base color ${hex}`}/>
        </div>
        <div className="card" style={{padding:20,display:'flex',flexDirection:'column',gap:16}}>
          <div className="section-label">{name} — Shade Scale</div>
          <div style={{display:'flex',height:64,borderRadius:'var(--radius-lg)',overflow:'hidden',boxShadow:'var(--shadow-sm)'}}>
            {KEYS.map(k=>(
              <div key={k} title={`${name}-${k}: ${scale[k]}`} style={{flex:1,background:scale[k],cursor:'pointer',display:'flex',alignItems:'flex-end',justifyContent:'center',paddingBottom:4,transition:'flex 0.2s'}}
                onClick={()=>navigator.clipboard?.writeText(scale[k])} role="button" aria-label={`Shade ${k}: ${scale[k]}`}
                onMouseEnter={e=>(e.currentTarget.style.flex='1.6')}
                onMouseLeave={e=>(e.currentTarget.style.flex='1')}>
                <span style={{fontFamily:'JetBrains Mono,monospace',fontSize:7,fontWeight:600,color:getText(scale[k])}}>{k}</span>
              </div>
            ))}
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(80px,1fr))',gap:8}}>
            {KEYS.map(k=>(
              <div key={k} style={{cursor:'pointer'}} onClick={()=>navigator.clipboard?.writeText(scale[k])}>
                <div style={{height:48,borderRadius:'var(--radius)',background:scale[k],border:'1.5px solid var(--border)',marginBottom:6,transition:'transform 0.1s',boxShadow:'var(--shadow-sm)'}}
                  onMouseEnter={e=>(e.currentTarget.style.transform='scale(1.05)')}
                  onMouseLeave={e=>(e.currentTarget.style.transform='scale(1)')} role="img" aria-label={`${name}-${k}: ${scale[k]}`}/>
                <div style={{fontSize:10,fontWeight:700,color:'var(--ink-3)',textAlign:'center'}}>{k}</div>
                <div className="mono" style={{fontSize:9,color:'var(--ink-4)',textAlign:'center'}}>{scale[k]}</div>
              </div>
            ))}
          </div>
          <div style={{background:'var(--bg)',borderRadius:'var(--radius)',padding:'12px 14px',border:'1.5px solid var(--border)'}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
              <span className="section-label">tailwind.config.js Preview</span>
              <CopyButton value={tw} size="sm"/>
            </div>
            <pre className="mono" style={{fontSize:10,color:'var(--ink-2)',whiteSpace:'pre-wrap',maxHeight:120,overflow:'auto'}}>{tw.slice(0,400)}...</pre>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
