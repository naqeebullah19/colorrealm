'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { Slider } from '@/components/ui/Slider';
import { blendColors } from '@/lib/colors/blend';
import { hexToHsl } from '@/lib/colors/conversions';
import Link from 'next/link';
export function ColorBlendClient() {
  const [c1,setC1]=useState('#E8533A');const [c2,setC2]=useState('#2A9D8F');const [steps,setSteps]=useState(10);
  const blended=blendColors(c1,c2,steps);const mid=blended[Math.floor(blended.length/2)];
  const getText=(h:string)=>hexToHsl(h).l>55?'rgba(0,0,0,0.7)':'rgba(255,255,255,0.9)';
  return (
    <ToolLayout title="Color Blender" description="Blend two colors and explore all HEX midpoints. Perfect for smooth gradient transitions." toolSlug="color-blend"
      seoContent={<><p>Color blending uses linear RGB interpolation to generate all intermediate values between two colors. Use <Link href="/tools/gradient-generator" style={{color:'var(--brand)'}}>CSS Gradient Generator</Link> to turn blended colors into a gradient.</p></>}>
      <div style={{padding:28,display:'flex',flexDirection:'column',gap:24,maxWidth:900}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 160px 1fr',gap:16}}>
          {[{l:'Color A',v:c1,s:setC1},{l:'Color B',v:c2,s:setC2}].map(({l,v,s},idx)=>(
            <div key={l} className="card" style={{padding:20}}>
              <div className="section-label" style={{marginBottom:12}}>{l}</div>
              <div style={{height:80,borderRadius:'var(--radius-lg)',background:v,marginBottom:14,boxShadow:'var(--shadow-sm)',transition:'background 0.1s'}} role="img" aria-label={`${l}: ${v}`}/>
              <div style={{display:'flex',gap:8}}>
                <input type="color" value={v} onChange={e=>s(e.target.value)} style={{width:40,height:40,borderRadius:'var(--radius)',flexShrink:0}} aria-label={l}/>
                <input type="text" value={v} onChange={e=>s(e.target.value)} className="input input-mono" style={{fontSize:13}}/>
              </div>
            </div>
          ))}
          <div className="card" style={{padding:20,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:12}}>
            <div className="section-label">Midpoint</div>
            <div style={{width:64,height:64,borderRadius:'var(--radius-lg)',background:mid,boxShadow:'var(--shadow)',border:'1.5px solid var(--border)'}} role="img" aria-label={`Midpoint: ${mid}`}/>
            <code className="mono" style={{fontSize:11,fontWeight:600,textTransform:'uppercase'}}>{mid}</code>
            <Slider label="Steps" value={steps} min={2} max={20} onChange={setSteps} className="w-full"/>
          </div>
        </div>
        {/* Spectrum */}
        <div className="card" style={{overflow:'hidden'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 16px',borderBottom:'1.5px solid var(--border)'}}>
            <div style={{fontSize:13,fontWeight:700,color:'var(--ink)'}}>Blend Spectrum — {steps} steps</div>
            <div style={{display:'flex',gap:8}}>
              <CopyButton value={JSON.stringify(blended)} label="Copy JSON" size="sm"/>
              <CopyButton value={blended.map((h,i)=>`--blend-${i}: ${h};`).join('\n')} label="CSS Vars" size="sm"/>
            </div>
          </div>
          <div style={{display:'flex',height:80}}>
            {blended.map((h,i)=>(
              <div key={i} style={{flex:1,background:h,cursor:'pointer',position:'relative',transition:'flex 0.15s'}}
                title={h} onClick={()=>navigator.clipboard?.writeText(h)} role="button" aria-label={`Step ${i}: ${h}`}
                onMouseEnter={e=>(e.currentTarget.style.flex='1.5')}
                onMouseLeave={e=>(e.currentTarget.style.flex='1')}>
                <div style={{position:'absolute',bottom:4,left:'50%',transform:'translateX(-50%)',fontSize:7,fontFamily:'JetBrains Mono,monospace',color:getText(h),opacity:0,transition:'opacity 0.15s',whiteSpace:'nowrap'}} className="hover-label">{h}</div>
              </div>
            ))}
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(80px,1fr))',gap:8,padding:16}}>
            {blended.map((h,i)=>(
              <div key={i} style={{textAlign:'center',cursor:'pointer'}} onClick={()=>navigator.clipboard?.writeText(h)}>
                <div style={{height:40,borderRadius:'var(--radius-sm)',background:h,border:'1.5px solid var(--border)',marginBottom:4,transition:'transform 0.1s'}}
                  onMouseEnter={e=>(e.currentTarget.style.transform='scale(1.05)')}
                  onMouseLeave={e=>(e.currentTarget.style.transform='scale(1)')} />
                <code style={{fontFamily:'JetBrains Mono,monospace',fontSize:8,textTransform:'uppercase',color:'var(--ink-3)'}}>{h}</code>
              </div>
            ))}
          </div>
        </div>
        <Link href="/tools/gradient-generator" className="btn btn-secondary" style={{alignSelf:'flex-start',gap:8,textDecoration:'none'}}>
          Turn into CSS Gradient →
        </Link>
      </div>
    </ToolLayout>
  );
}
