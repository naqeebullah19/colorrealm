'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { Slider } from '@/components/ui/Slider';
import { rgbToHsl, rgbToHex, hslToCss } from '@/lib/colors/conversions';
export function RgbToHslClient() {
  const [r,setR]=useState(232);const [g,setG]=useState(83);const [b,setB]=useState(58);
  const hsl=rgbToHsl({r,g,b});const hex=rgbToHex({r,g,b});const css=hslToCss(hsl);
  return (
    <ToolLayout title="RGB to HSL Converter" description="Convert RGB values to HSL with formula explanation, live preview, and CSS output." toolSlug="rgb-to-hsl"
      seoContent={<><p>RGB to HSL conversion helps when building CSS theming systems. HSL values let you adjust lightness and saturation independently, making it simple to generate hover states, dark mode variants, and shade scales programmatically.</p></>}>
      <div style={{padding:28,display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,maxWidth:860}}>
        <div className="card" style={{padding:24,display:'flex',flexDirection:'column',gap:18}}>
          <div className="section-label">RGB Input (0–255)</div>
          <div style={{height:100,borderRadius:'var(--radius-lg)',background:hex,boxShadow:'var(--shadow)',transition:'background 0.1s'}} role="img" aria-label={`Color rgb(${r},${g},${b})`}/>
          <Slider label="Red (R)" value={r} min={0} max={255} onChange={setR}/>
          <Slider label="Green (G)" value={g} min={0} max={255} onChange={setG}/>
          <Slider label="Blue (B)" value={b} min={0} max={255} onChange={setB}/>
          <div className="card" style={{padding:14,background:'var(--bg)'}}>
            <div className="section-label" style={{marginBottom:8}}>Conversion Formula</div>
            <div className="mono" style={{fontSize:11,color:'var(--ink-3)',lineHeight:1.8}}>
              r={r}/255 = {Math.round(r/255*100)/100}<br/>
              g={g}/255 = {Math.round(g/255*100)/100}<br/>
              b={b}/255 = {Math.round(b/255*100)/100}<br/>
              L = (max+min)/2 = {hsl.l}%
            </div>
          </div>
        </div>
        <div className="card" style={{padding:24,display:'flex',flexDirection:'column',gap:10}}>
          <div className="section-label" style={{marginBottom:4}}>HSL Output</div>
          {[{l:'hsl()',v:css},{l:'H',v:`${hsl.h}°`},{l:'S',v:`${hsl.s}%`},{l:'L',v:`${hsl.l}%`},{l:'HEX',v:hex.toUpperCase()},{l:'CSS Var',v:`--color: ${css};`}].map(({l,v})=>(
            <div key={l} className="output-row">
              <span style={{fontSize:11,fontWeight:700,color:'var(--brand)',textTransform:'uppercase',width:52,flexShrink:0}}>{l}</span>
              <code className="mono" style={{flex:1,fontSize:12,color:'var(--ink-2)'}}>{v}</code>
              <CopyButton value={v} size="sm"/>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
}
