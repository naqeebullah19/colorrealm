'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { buildGradient, PRESET_GRADIENTS } from '@/lib/colors/gradients';
import type { GradientConfig, ColorStop } from '@/types';
const DEF:GradientConfig={type:'linear',angle:135,stops:[{id:'1',color:'#E8533A',position:0},{id:'2',color:'#2A9D8F',position:100}],radialShape:'circle'};
export function GradientGeneratorClient() {
  const [cfg,setCfg]=useState<GradientConfig>(DEF);
  const css=buildGradient(cfg);const full=`background: ${css};`;
  const upd=(id:string,u:Partial<ColorStop>)=>setCfg(p=>({...p,stops:p.stops.map(s=>s.id===id?{...s,...u}:s)}));
  const add=()=>{if(cfg.stops.length<8)setCfg(p=>({...p,stops:[...p.stops,{id:Date.now().toString(),color:'#F6F6F4',position:50}].sort((a,b)=>a.position-b.position)}));};
  const del=(id:string)=>{if(cfg.stops.length>2)setCfg(p=>({...p,stops:p.stops.filter(s=>s.id!==id)}));};
  return (
    <ToolLayout title="CSS Gradient Generator" description="Build linear, radial, and conic CSS gradients visually. Copy CSS or Tailwind code instantly." toolSlug="gradient-generator"
      seoContent={<><p>CSS gradients are created with background: linear-gradient(), radial-gradient(), or conic-gradient(). Add multiple color stops at precise positions for complex, layered gradient effects.</p></>}>
      <div style={{padding:28,display:'grid',gridTemplateColumns:'300px 1fr',gap:24,maxWidth:900}}>
        <div className="card" style={{padding:20,display:'flex',flexDirection:'column',gap:16}}>
          <div>
            <div className="section-label" style={{marginBottom:10}}>Type</div>
            <div style={{display:'flex',gap:6}}>
              {(['linear','radial','conic'] as const).map(t=>(
                <button key={t} onClick={()=>setCfg(p=>({...p,type:t}))} className={`btn btn-sm ${cfg.type===t?'btn-primary':'btn-secondary'}`} style={{flex:1,fontSize:11,textTransform:'capitalize'}}>{t}</button>
              ))}
            </div>
          </div>
          {cfg.type==='linear'&&(
            <div>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
                <span className="section-label">Angle</span>
                <span className="mono" style={{fontSize:13,fontWeight:500,color:'var(--ink-2)'}}>{cfg.angle}°</span>
              </div>
              <input type="range" min={0} max={360} value={cfg.angle} onChange={e=>setCfg(p=>({...p,angle:Number(e.target.value)}))} aria-label="Gradient angle"/>
            </div>
          )}
          <div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
              <div className="section-label">Color Stops</div>
              <button onClick={add} className="btn btn-ghost btn-sm" style={{fontSize:11}}>+ Add</button>
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {cfg.stops.map(s=>(
                <div key={s.id} style={{display:'flex',alignItems:'center',gap:8,padding:'8px 10px',background:'var(--bg)',borderRadius:'var(--radius)',border:'1.5px solid var(--border)'}}>
                  <input type="color" value={s.color} onChange={e=>upd(s.id,{color:e.target.value})} style={{width:30,height:30,borderRadius:6,flexShrink:0}} aria-label="Stop color"/>
                  <input type="range" min={0} max={100} value={s.position} onChange={e=>upd(s.id,{position:Number(e.target.value)})} style={{flex:1}} aria-label={`Stop position ${s.position}%`}/>
                  <span className="mono" style={{fontSize:11,width:32,textAlign:'right',flexShrink:0}}>{s.position}%</span>
                  <button onClick={()=>del(s.id)} style={{border:'none',background:'none',cursor:'pointer',color:'var(--ink-4)',fontSize:14,flexShrink:0,padding:'0 2px'}} aria-label="Remove stop">✕</button>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-label" style={{marginBottom:8}}>Presets</div>
            <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
              {PRESET_GRADIENTS.map(p=>(
                <button key={p.name} onClick={()=>setCfg(p.config)}
                  style={{height:32,width:64,borderRadius:'var(--radius-sm)',border:'1.5px solid rgba(0,0,0,0.08)',cursor:'pointer',background:buildGradient(p.config),fontSize:9,fontWeight:700,color:'rgba(255,255,255,0.9)',textShadow:'0 1px 2px rgba(0,0,0,0.5)',transition:'transform 0.1s'}}
                  onMouseEnter={e=>(e.currentTarget.style.transform='scale(1.05)')}
                  onMouseLeave={e=>(e.currentTarget.style.transform='scale(1)')}
                  title={p.name}>{p.name}</button>
              ))}
            </div>
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <div style={{height:220,borderRadius:'var(--radius-xl)',background:css,boxShadow:'var(--shadow-lg)',transition:'background 0.2s'}} role="img" aria-label="CSS gradient preview"/>
          <div className="card" style={{padding:20,display:'flex',flexDirection:'column',gap:10}}>
            <div className="section-label">CSS Output</div>
            {[{l:'CSS',v:full},{l:'CSS Var',v:`--gradient: ${css};`}].map(({l,v})=>(
              <div key={l} style={{background:'var(--bg)',borderRadius:'var(--radius)',padding:'12px 14px',border:'1.5px solid var(--border)'}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                  <span style={{fontSize:11,fontWeight:700,color:'var(--brand)',textTransform:'uppercase'}}>{l}</span>
                  <CopyButton value={v} size="sm"/>
                </div>
                <code className="mono" style={{fontSize:11,display:'block',whiteSpace:'pre-wrap',wordBreak:'break-all',color:'var(--ink-2)'}}>{v}</code>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
