'use client';
import { useState, useEffect, useCallback } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { hexToRgb, hexToHsl, rgbToCss, hslToCss } from '@/lib/colors/conversions';
import { Shuffle, Lock, Unlock } from 'lucide-react';
type Mode='all'|'warm'|'cool'|'pastel'|'dark'|'neon';
function rnd(m: Mode): string {
  const r=()=>Math.floor(Math.random()*256);
  switch(m){
    case 'warm': {const rv=r()%128+128,gv=r()%100;return `#${rv.toString(16).padStart(2,'0')}${gv.toString(16).padStart(2,'0')}${(r()%60).toString(16).padStart(2,'0')}`;}
    case 'cool': {const bv=r()%128+100,gv=r()%100+50;return `#${(r()%80).toString(16).padStart(2,'0')}${gv.toString(16).padStart(2,'0')}${bv.toString(16).padStart(2,'0')}`;}
    case 'pastel': {const c=()=>Math.floor(Math.random()*105+150);return `#${c().toString(16).padStart(2,'0')}${c().toString(16).padStart(2,'0')}${c().toString(16).padStart(2,'0')}`;}
    case 'dark': {const c=()=>Math.floor(Math.random()*80);return `#${c().toString(16).padStart(2,'0')}${c().toString(16).padStart(2,'0')}${c().toString(16).padStart(2,'0')}`;}
    case 'neon': return ['#FF6B6B','#FFD93D','#6BCB77','#4D96FF','#FF6BDB','#FF9F1C'][Math.floor(Math.random()*6)];
    default: return '#'+Math.floor(Math.random()*0xFFFFFF).toString(16).padStart(6,'0');
  }
}
export function RandomColorClient() {
  const [mode, setMode] = useState<Mode>('all');
  const [color, setColor] = useState('#E8533A');
  const [five, setFive] = useState<Array<{hex:string;locked:boolean}>>(() => Array.from({length:5},()=>({hex:rnd('all'),locked:false})));
  const [history, setHistory] = useState<string[]>([]);
  const generate = useCallback(()=>{
    const c=rnd(mode); setColor(c); setHistory(p=>[c,...p].slice(0,12));
    setFive(p=>p.map(e=>e.locked?e:{hex:rnd(mode),locked:false}));
  },[mode]);
  useEffect(()=>{
    const h=(e:KeyboardEvent)=>{if(e.code==='Space'&&e.target===document.body){e.preventDefault();generate();}};
    window.addEventListener('keydown',h); return()=>window.removeEventListener('keydown',h);
  },[generate]);
  const rgb=hexToRgb(color); const hsl=hexToHsl(color);
  const textC=hsl.l>55?'rgba(0,0,0,0.75)':'rgba(255,255,255,0.95)';
  const MODES: Mode[]=['all','warm','cool','pastel','dark','neon'];
  return (
    <ToolLayout title="Random Color Generator" description="Generate random colors instantly. Filter by mood and lock your favorites."
      toolSlug="random-color-generator"
      seoContent={<><p>Generate truly random HEX colors or filter by mood — warm tones, cool blues, soft pastels, deep darks. Lock individual colors in the 5-swatch view and press spacebar to regenerate the rest.</p></>}>
      <div style={{padding:28,display:'flex',flexDirection:'column',gap:24,maxWidth:860}}>
        {/* Mode selector */}
        <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
          {MODES.map(m=>(
            <button key={m} onClick={()=>setMode(m)} className={`btn btn-sm ${mode===m?'btn-primary':'btn-secondary'}`} style={{textTransform:'capitalize'}}>{m}</button>
          ))}
        </div>
        {/* Main color */}
        <div className="card" style={{overflow:'hidden'}}>
          <div style={{height:220,background:color,position:'relative',display:'flex',alignItems:'flex-end',padding:20,transition:'background 0.25s'}}
            role="img" aria-label={`Active color ${color}`}>
            <div style={{background:'rgba(0,0,0,0.25)',borderRadius:'var(--radius-lg)',padding:'10px 16px',backdropFilter:'blur(8px)'}}>
              <div style={{fontFamily:'JetBrains Mono,monospace',fontSize:28,fontWeight:700,color:textC,textTransform:'uppercase',letterSpacing:'0.04em'}}>{color.toUpperCase()}</div>
              <div style={{fontSize:12,color:textC,opacity:0.8,marginTop:2}}>{rgbToCss(rgb)} / {hslToCss(hsl)}</div>
            </div>
            <div style={{position:'absolute',top:14,right:14,display:'flex',gap:8}}>
              <CopyButton value={color.toUpperCase()} label="Copy" size="sm" />
            </div>
          </div>
          <div style={{padding:16,display:'flex',gap:10}}>
            <button onClick={generate} className="btn btn-primary" style={{flex:1,gap:8,justifyContent:'center'}}>
              <Shuffle size={16} strokeWidth={2.2}/> Generate New Color <span style={{fontSize:11,opacity:0.7}}>[Space]</span>
            </button>
          </div>
        </div>
        {/* 5-up view */}
        <div className="card" style={{overflow:'hidden'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 16px',borderBottom:'1.5px solid var(--border)'}}>
            <div style={{fontSize:13,fontWeight:700,color:'var(--ink)'}}>5-Color Palette</div>
            <button onClick={generate} className="btn btn-secondary btn-sm" style={{gap:6}}><Shuffle size={12} strokeWidth={2}/> Refresh</button>
          </div>
          <div style={{display:'flex',height:120}}>
            {five.map((c,i)=>(
              <div key={i} style={{flex:1,background:c.hex,position:'relative',cursor:'pointer',transition:'flex 0.2s',borderRight:i<4?'1.5px solid rgba(255,255,255,0.15)':'none'}}
                onClick={()=>navigator.clipboard?.writeText(c.hex)}
                onMouseEnter={e=>(e.currentTarget.style.flex='1.3')}
                onMouseLeave={e=>(e.currentTarget.style.flex='1')}>
                <button onClick={e=>{e.stopPropagation();setFive(p=>p.map((x,j)=>j===i?{...x,locked:!x.locked}:x));}}
                  style={{position:'absolute',top:6,right:6,background:'rgba(0,0,0,0.25)',border:'none',borderRadius:'50%',width:26,height:26,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}
                  aria-label={c.locked?'Unlock':'Lock'}>
                  {c.locked?<Lock size={11} color="white" strokeWidth={2.5}/>:<Unlock size={11} color="rgba(255,255,255,0.7)" strokeWidth={2}/>}
                </button>
                <div style={{position:'absolute',bottom:6,left:'50%',transform:'translateX(-50%)',fontFamily:'JetBrains Mono,monospace',fontSize:8,fontWeight:600,color:hexToHsl(c.hex).l>55?'rgba(0,0,0,0.65)':'rgba(255,255,255,0.85)',whiteSpace:'nowrap'}}>
                  {c.hex.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* History */}
        {history.length>0&&(
          <div>
            <div className="section-label" style={{marginBottom:10}}>History</div>
            <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
              {history.map((h,i)=>(
                <button key={i} onClick={()=>setColor(h)} title={h}
                  style={{width:36,height:36,borderRadius:'var(--radius-sm)',background:h,border:'1.5px solid var(--border)',cursor:'pointer',transition:'transform 0.1s,box-shadow 0.1s'}}
                  onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.1)';e.currentTarget.style.boxShadow='var(--shadow)';}}
                  onMouseLeave={e=>{e.currentTarget.style.transform='scale(1)';e.currentTarget.style.boxShadow='none';}} />
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
