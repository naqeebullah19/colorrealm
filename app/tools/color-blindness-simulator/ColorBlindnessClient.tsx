'use client';
import { useState, useRef, useCallback } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { applyColorBlindness } from '@/lib/colors/colorBlindness';
import { downloadCanvas } from '@/lib/utils/download';
import { Upload, Download } from 'lucide-react';
import Link from 'next/link';
import type { ColorBlindnessType } from '@/types';

const TYPES: Array<{type:ColorBlindnessType;label:string;desc:string;badge:string}> = [
  {type:'normal',label:'Normal Vision',desc:'Original image',badge:''},
  {type:'deuteranopia',label:'Deuteranopia',desc:'Red-green (green)',badge:'~6% of men'},
  {type:'protanopia',label:'Protanopia',desc:'Red-green (red)',badge:'~1% of men'},
  {type:'tritanopia',label:'Tritanopia',desc:'Blue-yellow',badge:'<1%'},
  {type:'achromatopsia',label:'Achromatopsia',desc:'Complete color blindness',badge:'0.003%'},
];

export function ColorBlindnessClient() {
  const origRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [type, setType] = useState<ColorBlindnessType>('deuteranopia');
  const [preview, setPreview] = useState<string|null>(null);

  const simulate = useCallback((t: ColorBlindnessType, w: number, h: number) => {
    const orig=origRef.current; const sim=simRef.current;
    if(!orig||!sim) return;
    sim.width=w; sim.height=h;
    sim.getContext('2d')!.putImageData(applyColorBlindness(orig.getContext('2d')!.getImageData(0,0,w,h),t),0,0);
  },[]);

  const load = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = e => {
      const url = e.target?.result as string;
      setPreview(url);
      const img = new Image();
      img.onload = () => {
        const c=origRef.current!;
        c.width=img.naturalWidth; c.height=img.naturalHeight;
        c.getContext('2d')!.drawImage(img,0,0);
        setLoaded(true);
        simulate(type,img.naturalWidth,img.naturalHeight);
      };
      img.src = url;
    };
    reader.readAsDataURL(file);
  },[type,simulate]);

  const changeType = (t: ColorBlindnessType) => {
    setType(t);
    if(!loaded||!origRef.current) return;
    simulate(t,origRef.current.width,origRef.current.height);
  };

  return (
    <ToolLayout title="Color Blindness Simulator" description="Test how your designs appear to users with different types of color vision deficiency."
      toolSlug="color-blindness-simulator"
      seoContent={<><p>About 1 in 12 men has some form of color vision deficiency. Deuteranopia (red-green) affects ~6% of men globally. Always test your UI palette against multiple deficiency types and combine with the <Link href="/tools/contrast-checker" style={{color:'var(--brand)'}}>WCAG Contrast Checker</Link> for full accessibility compliance.</p></>}>

      <div style={{padding:28,display:'grid',gridTemplateColumns:'240px 1fr',gap:24,maxWidth:1080}}>

        {/* Controls */}
        <div className="card" style={{padding:20,display:'flex',flexDirection:'column',gap:12}}>
          <div className="section-label">Vision Type</div>
          {TYPES.map(({type:t,label,desc,badge})=>(
            <button key={t} onClick={()=>changeType(t)}
              style={{display:'flex',flexDirection:'column',alignItems:'flex-start',width:'100%',padding:'10px 12px',borderRadius:'var(--radius)',border:`1.5px solid ${type===t?'var(--brand)':'var(--border)'}`,background:type===t?'var(--brand-light)':'transparent',cursor:'pointer',transition:'all 0.12s',textAlign:'left'}}>
              <div style={{fontSize:13,fontWeight:700,color:type===t?'var(--brand)':'var(--ink)',marginBottom:2}}>{label}</div>
              <div style={{fontSize:11,color:type===t?'var(--brand)':'var(--ink-4)',display:'flex',alignItems:'center',gap:6}}>
                {desc}
                {badge&&<span style={{padding:'1px 6px',borderRadius:99,background:'var(--bg-subtle)',fontSize:9,fontWeight:700,color:'var(--ink-3)'}}>{badge}</span>}
              </div>
            </button>
          ))}

          <div style={{borderTop:'1.5px solid var(--border)',paddingTop:14,display:'flex',flexDirection:'column',gap:8}}>
            <label className="btn btn-primary" style={{cursor:'pointer',gap:8,justifyContent:'center',display:'flex'}}>
              <Upload size={14} strokeWidth={2.2}/> Upload Design
              <input type="file" accept="image/*" className="hidden" onChange={e=>{if(e.target.files?.[0])load(e.target.files[0]);}}/>
            </label>
            {loaded&&(
              <button onClick={()=>simRef.current&&downloadCanvas(simRef.current,`${type}.png`)} className="btn btn-secondary" style={{gap:8}}>
                <Download size={14}/> Download Simulation
              </button>
            )}
            {loaded&&(
              <button onClick={()=>{setLoaded(false);setPreview(null);}} className="btn btn-ghost" style={{fontSize:12}}>↺ Reset</button>
            )}
          </div>

          <div style={{borderTop:'1.5px solid var(--border)',paddingTop:14}}>
            <div className="section-label" style={{marginBottom:10}}>Global Statistics</div>
            {[['~8%','of men affected'],['~0.5%','of women affected'],['300M+','people globally']].map(([n,l])=>(
              <div key={n} style={{display:'flex',justifyContent:'space-between',padding:'6px 0',borderBottom:'1px solid var(--border)'}}>
                <span style={{fontSize:14,fontWeight:700,color:'var(--ink)',fontFamily:'JetBrains Mono,monospace'}}>{n}</span>
                <span style={{fontSize:11,color:'var(--ink-4)'}}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Canvas comparison */}
        <div>
          {!loaded ? (
            <label className="card" style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:60,minHeight:400,cursor:'pointer',border:'2px dashed var(--border-md)'}}
              onDrop={e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f?.type.startsWith('image/'))load(f);}}
              onDragOver={e=>e.preventDefault()}>
              <div style={{width:72,height:72,borderRadius:'var(--radius-xl)',background:'var(--brand-light)',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:20}}>
                <Upload size={32} color="var(--brand)" strokeWidth={2}/>
              </div>
              <div style={{fontSize:18,fontWeight:700,color:'var(--ink)',marginBottom:8}}>Upload your design</div>
              <p style={{fontSize:13,color:'var(--ink-3)',textAlign:'center',maxWidth:300}}>Drop a screenshot, UI mockup, or any image to simulate color vision deficiency</p>
              <input type="file" accept="image/*" className="hidden" onChange={e=>{if(e.target.files?.[0])load(e.target.files[0]);}}/>
            </label>
          ) : (
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              <div className="card" style={{overflow:'hidden'}}>
                <div style={{padding:'10px 14px',borderBottom:'1.5px solid var(--border)',display:'flex',alignItems:'center',gap:8}}>
                  <div style={{width:8,height:8,borderRadius:'50%',background:'#2A9D8F'}}/>
                  <span style={{fontSize:12,fontWeight:700,color:'var(--ink)'}}>Original</span>
                </div>
                <canvas ref={origRef} style={{maxWidth:'100%',display:'block'}} aria-label="Original image"/>
              </div>
              <div className="card" style={{overflow:'hidden'}}>
                <div style={{padding:'10px 14px',borderBottom:'1.5px solid var(--border)',display:'flex',alignItems:'center',gap:8}}>
                  <div style={{width:8,height:8,borderRadius:'50%',background:'var(--brand)'}}/>
                  <span style={{fontSize:12,fontWeight:700,color:'var(--ink)'}}>{TYPES.find(t=>t.type===type)?.label}</span>
                  <span className="badge badge-muted" style={{marginLeft:'auto',fontSize:9}}>{TYPES.find(t=>t.type===type)?.desc}</span>
                </div>
                <canvas ref={simRef} style={{maxWidth:'100%',display:'block'}} aria-label="Color blindness simulation"/>
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
