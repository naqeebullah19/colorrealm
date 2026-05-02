'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { Slider } from '@/components/ui/Slider';
import { hexToRgb, hexWithAlpha } from '@/lib/colors/conversions';
import { isValidHex } from '@/lib/utils/validation';
const BG=[{l:'White',v:'#FFFFFF'},{l:'Dark',v:'#1A1A1A'},{l:'Checker',v:'checker'}];
export function OpacityPreviewerClient() {
  const [hex,setHex]=useState('#E8533A');const [op,setOp]=useState(80);const [bg,setBg]=useState('checker');
  const valid=isValidHex(hex);const rgb=valid?hexToRgb(hex):{r:232,g:83,b:58};const alpha=op/100;
  const rgba=`rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;const hexA=valid?hexWithAlpha(hex,alpha):'';
  return (
    <ToolLayout title="Opacity Previewer" description="Preview color transparency at any opacity level. Generate CSS rgba() and hex-alpha values." toolSlug="opacity-previewer"
      seoContent={<><p>CSS opacity affects all child elements. Use rgba() alpha channel for semi-transparent backgrounds without affecting children. The hexadecimal alpha format (#RRGGBBAA) is supported in modern browsers.</p></>}>
      <div style={{padding:28,display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,maxWidth:860}}>
        <div className="card" style={{padding:24,display:'flex',flexDirection:'column',gap:18}}>
          <div className="section-label">Settings</div>
          <div>
            <label style={{fontSize:13,fontWeight:600,color:'var(--ink-2)',display:'block',marginBottom:8}}>Base Color</label>
            <div style={{display:'flex',gap:10}}>
              <input type="color" value={hex} onChange={e=>setHex(e.target.value)} style={{width:44,height:44,borderRadius:'var(--radius)',flexShrink:0}} aria-label="Base color"/>
              <input type="text" value={hex} onChange={e=>setHex(e.target.value)} className="input input-mono" style={{fontSize:15}}/>
            </div>
          </div>
          <Slider label="Opacity" value={op} min={0} max={100} onChange={setOp} unit="%"/>
          <div style={{display:'flex',gap:6}}>
            {[10,25,50,75,90,100].map(p=>(
              <button key={p} onClick={()=>setOp(p)} className={`btn btn-sm ${op===p?'btn-primary':'btn-secondary'}`} style={{flex:1,padding:'5px 2px',fontSize:11}}>{p}%</button>
            ))}
          </div>
          <div>
            <div className="section-label" style={{marginBottom:8}}>Preview Background</div>
            <div style={{display:'flex',gap:6}}>
              {BG.map(({l,v})=>(
                <button key={v} onClick={()=>setBg(v)} className={`btn btn-sm ${bg===v?'btn-primary':'btn-secondary'}`} style={{flex:1,fontSize:11}}>{l}</button>
              ))}
            </div>
          </div>
          <button onClick={()=>{setHex('#F6F6F4');setOp(12);setBg('checker');}} className="btn btn-secondary" style={{fontSize:12}}>✨ Glassmorphism Preset</button>
        </div>
        <div className="card" style={{padding:24,display:'flex',flexDirection:'column',gap:16}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div className="section-label">Preview</div>
            <span style={{fontFamily:'JetBrains Mono,monospace',fontSize:28,fontWeight:700,color:'var(--ink)',fontFeatureSettings:'"tnum" 1'}}>{op}%</span>
          </div>
          <div className={bg==='checker'?'checker-bg':''} style={{height:140,borderRadius:'var(--radius-lg)',background:bg!=='checker'?bg:undefined,border:'1.5px solid var(--border)',position:'relative',overflow:'hidden'}}>
            <div style={{position:'absolute',inset:0,background:hex,opacity:alpha,borderRadius:'inherit'}}/>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(10,1fr)',gap:3}}>
            {[10,20,30,40,50,60,70,80,90,100].map(p=>(
              <div key={p} className="checker-bg" style={{borderRadius:'var(--radius-sm)',aspectRatio:'1',position:'relative',overflow:'hidden',border:'1px solid var(--border)',cursor:'pointer'}} onClick={()=>setOp(p)} title={`${p}%`}>
                <div style={{position:'absolute',inset:0,background:hex,opacity:p/100}}/>
              </div>
            ))}
          </div>
          <div className="section-label" style={{marginTop:4}}>CSS Output</div>
          {[{l:'rgba()',v:rgba},{l:'opacity',v:`opacity: ${alpha};`},{l:'hex+α',v:hexA}].map(({l,v})=>(
            <div key={l} className="output-row">
              <span style={{fontSize:11,fontWeight:700,color:'var(--brand)',textTransform:'uppercase',width:52,flexShrink:0}}>{l}</span>
              <code className="mono" style={{flex:1,fontSize:11,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{v}</code>
              <CopyButton value={v} size="sm"/>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
}
