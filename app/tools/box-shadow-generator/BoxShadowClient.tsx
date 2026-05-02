'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { Slider } from '@/components/ui/Slider';
import { hexToRgb } from '@/lib/colors/conversions';
interface Layer{id:string;x:number;y:number;blur:number;spread:number;color:string;opacity:number;inset:boolean;}
const D:Layer={id:'1',x:0,y:4,blur:16,spread:0,color:'#1A1A1A',opacity:15,inset:false};
const PRESETS=[
  {n:'Soft',l:[{...D,x:0,y:8,blur:24,opacity:10}]},
  {n:'Hard',l:[{...D,x:4,y:4,blur:0,opacity:75}]},
  {n:'Lifted',l:[{...D,id:'1',x:0,y:2,blur:4,opacity:8},{...D,id:'2',x:0,y:12,blur:32,opacity:10}]},
  {n:'Glow',l:[{...D,x:0,y:0,blur:20,spread:4,color:'#E8533A',opacity:50}]},
  {n:'Neomorph',l:[{...D,id:'1',x:-6,y:-6,blur:12,color:'#FFFFFF',opacity:80},{...D,id:'2',x:6,y:6,blur:12,opacity:20}]},
];
function buildCSS(ls:Layer[]){return ls.map(l=>{const{r,g,b}=hexToRgb(l.color);return `${l.inset?'inset ':''}${l.x}px ${l.y}px ${l.blur}px ${l.spread}px rgba(${r},${g},${b},${(l.opacity/100).toFixed(2)})`;}).join(', ');}
export function BoxShadowClient() {
  const [layers,setLayers]=useState<Layer[]>([D]);const [active,setActive]=useState(0);
  const layer=layers[active];const shadow=buildCSS(layers);const fullCss=`box-shadow: ${shadow};`;
  const upd=(u:Partial<Layer>)=>setLayers(p=>p.map((l,i)=>i===active?{...l,...u}:l));
  return (
    <ToolLayout title="Box Shadow Generator" description="Build CSS box shadows visually. Multiple layers, presets, live preview, and Tailwind output." toolSlug="box-shadow-generator"
      seoContent={<><p>CSS box-shadow: [inset] x-offset y-offset blur spread color. Stack multiple shadows for realistic depth — use a light subtle shadow combined with a larger diffuse shadow for the best results.</p></>}>
      <div style={{padding:28,display:'grid',gridTemplateColumns:'300px 1fr',gap:24,maxWidth:900}}>
        <div className="card" style={{padding:20,display:'flex',flexDirection:'column',gap:14}}>
          <div className="section-label">Presets</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:6}}>
            {PRESETS.map(p=>(
              <button key={p.n} onClick={()=>{setLayers(p.l);setActive(0);}} className="btn btn-secondary btn-sm" style={{fontSize:11,justifyContent:'center'}}>{p.n}</button>
            ))}
          </div>
          <div style={{borderTop:'1.5px solid var(--border)',paddingTop:14}}>
            <div style={{display:'flex',gap:4,flexWrap:'wrap',marginBottom:12}}>
              {layers.map((_,i)=>(
                <button key={i} onClick={()=>setActive(i)} className={`btn btn-sm ${active===i?'btn-primary':'btn-secondary'}`} style={{padding:'4px 10px',fontSize:11}}>Layer {i+1}</button>
              ))}
              {layers.length<5&&<button onClick={()=>{setLayers(p=>[...p,{...D,id:Date.now().toString()}]);setActive(layers.length);}} className="btn btn-secondary btn-sm" style={{padding:'4px 10px',fontSize:11}}>+</button>}
              {layers.length>1&&<button onClick={()=>{setLayers(p=>p.filter((_,i)=>i!==active));setActive(0);}} className="btn btn-sm" style={{padding:'4px 10px',fontSize:11,color:'#C23B22',borderColor:'#F4BFB0',background:'#FEF0EE'}}>✕</button>}
            </div>
            {layer&&(
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                <div style={{display:'flex',gap:8}}>
                  <input type="color" value={layer.color} onChange={e=>upd({color:e.target.value})} style={{width:40,height:40,borderRadius:'var(--radius)',flexShrink:0}} aria-label="Shadow color"/>
                  <input type="text" value={layer.color} onChange={e=>upd({color:e.target.value})} className="input input-mono" style={{fontSize:13}}/>
                  <button onClick={()=>upd({inset:!layer.inset})} className={`btn btn-sm ${layer.inset?'btn-primary':'btn-secondary'}`} style={{flexShrink:0,fontSize:11}}>Inset</button>
                </div>
                <Slider label="X Offset" value={layer.x} min={-100} max={100} onChange={v=>upd({x:v})} unit="px"/>
                <Slider label="Y Offset" value={layer.y} min={-100} max={100} onChange={v=>upd({y:v})} unit="px"/>
                <Slider label="Blur Radius" value={layer.blur} min={0} max={100} onChange={v=>upd({blur:v})} unit="px"/>
                <Slider label="Spread Radius" value={layer.spread} min={-50} max={50} onChange={v=>upd({spread:v})} unit="px"/>
                <Slider label="Opacity" value={layer.opacity} min={0} max={100} onChange={v=>upd({opacity:v})} unit="%"/>
              </div>
            )}
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <div className="card" style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',minHeight:220,background:'var(--bg)'}}>
            <div style={{width:160,height:100,background:'var(--bg-card)',borderRadius:'var(--radius-lg)',boxShadow:shadow,transition:'box-shadow 0.2s'}} role="img" aria-label="Box shadow preview"/>
          </div>
          <div className="card" style={{padding:20,display:'flex',flexDirection:'column',gap:10}}>
            <div className="section-label">CSS Output</div>
            {[{l:'CSS',v:fullCss},{l:'Tailwind',v:`shadow-[${shadow.replace(/,\s*/g,',')}]`}].map(({l,v})=>(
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
