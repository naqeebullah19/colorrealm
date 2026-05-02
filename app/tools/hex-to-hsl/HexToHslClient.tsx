'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { Slider } from '@/components/ui/Slider';
import { hexToHsl, hslToHex, hexToRgb, hslToCss } from '@/lib/colors/conversions';
import { isValidHex, normalizeHexInput } from '@/lib/utils/validation';
export function HexToHslClient() {
  const [hex, setHex] = useState('#E8533A'); const [inp, setInp] = useState('#E8533A');
  const valid = isValidHex(hex); const hsl = valid?hexToHsl(hex):{h:10,s:76,l:57}; const [alpha, setAlpha] = useState(100);
  const onHex=(v:string)=>{setInp(v);const n=normalizeHexInput(v);if(isValidHex(n))setHex(n);};
  const onSlide=(k:'h'|'s'|'l',v:number)=>{const u={...hsl,[k]:v};const n=hslToHex(u);setHex(n);setInp(n);};
  const css=hslToCss(hsl); const cssa=`hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${alpha/100})`;
  const rgb=hexToRgb(hex);
  return (
    <ToolLayout title="HEX to HSL Converter" description="Convert HEX to HSL with interactive sliders and CSS variable output." toolSlug="hex-to-hsl"
      seoContent={<><p>HSL makes CSS theming effortless. Adjust lightness for hover states, dark mode variants, and shade scales without changing your base hue. See also: <a href="/tools/rgb-to-hsl" style={{color:'var(--brand)'}}>RGB to HSL</a>.</p></>}>
      <div style={{padding:28,display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,maxWidth:860}}>
        <div className="card" style={{padding:24,display:'flex',flexDirection:'column',gap:18}}>
          <div className="section-label">Input Color</div>
          <div style={{display:'flex',gap:10,alignItems:'center'}}>
            <input type="color" value={hex} onChange={e=>{setHex(e.target.value);setInp(e.target.value);}} style={{width:52,height:52,borderRadius:'var(--radius)',flexShrink:0}} aria-label="Color picker"/>
            <input type="text" value={inp} onChange={e=>onHex(e.target.value)} className="input input-mono" style={{fontSize:16,fontWeight:600,textTransform:'uppercase'}}/>
          </div>
          <div style={{height:120,borderRadius:'var(--radius-lg)',background:hex,boxShadow:'var(--shadow)',transition:'background 0.15s'}} role="img" aria-label={`Color ${hex}`}/>
          <div style={{borderTop:'1.5px solid var(--border)',paddingTop:18,display:'flex',flexDirection:'column',gap:14}}>
            <div className="section-label">Adjust HSL</div>
            <Slider label="Hue" value={hsl.h} min={0} max={360} onChange={v=>onSlide('h',v)} unit="°"/>
            <Slider label="Saturation" value={hsl.s} min={0} max={100} onChange={v=>onSlide('s',v)} unit="%"/>
            <Slider label="Lightness" value={hsl.l} min={0} max={100} onChange={v=>onSlide('l',v)} unit="%"/>
            <Slider label="Alpha" value={alpha} min={0} max={100} onChange={setAlpha} unit="%"/>
          </div>
        </div>
        <div className="card" style={{padding:24,display:'flex',flexDirection:'column',gap:10}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
            <div className="section-label">CSS Output</div>
            <CopyButton value={css} label="Copy hsl()" size="sm"/>
          </div>
          {[{l:'hsl()',v:css},{l:'hsla()',v:cssa},{l:'CSS Var',v:`--color: ${css};`},{l:'HEX',v:hex.toUpperCase()},{l:'RGB',v:`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`}].map(({l,v})=>(
            <div key={l} className="output-row">
              <span style={{fontSize:11,fontWeight:700,color:'var(--brand)',textTransform:'uppercase',width:52,flexShrink:0}}>{l}</span>
              <code className="mono" style={{flex:1,fontSize:12,color:'var(--ink-2)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{v}</code>
              <CopyButton value={v} size="sm"/>
            </div>
          ))}
          <div style={{marginTop:8}} className="section-label">Transparency Preview</div>
          <div className="checker-bg" style={{height:52,borderRadius:'var(--radius)',position:'relative',overflow:'hidden',border:'1.5px solid var(--border)'}}>
            <div style={{position:'absolute',inset:0,background:hex,opacity:alpha/100,borderRadius:'inherit'}}/>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
