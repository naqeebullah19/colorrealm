'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { getContrastRatio } from '@/lib/colors/contrast';
import { CheckCircle, XCircle } from 'lucide-react';

const SIZES=[11,12,14,16,18,20,24,32,48];
const WEIGHTS=[{l:'Light',v:'300'},{l:'Regular',v:'400'},{l:'Medium',v:'500'},{l:'Bold',v:'700'}];
const SAMPLE='The quick brown fox jumps over the lazy dog. Good typography is the foundation of great interface design.';

export function TextColorPreviewClient() {
  const [fg,setFg]=useState('#1A1A1A');const [bg,setBg]=useState('#F6F6F4');
  const [size,setSize]=useState(16);const [weight,setWeight]=useState('400');
  const ratio=getContrastRatio(fg,bg);const aa=ratio>=4.5;const aaa=ratio>=7;
  const css=`color: ${fg};\nbackground-color: ${bg};`;
  return (
    <ToolLayout title="Text Color Preview" description="Preview font and background color combinations with WCAG accessibility scoring."
      toolSlug="text-color-preview"
      seoContent={<><p>Readable text requires a minimum 4.5:1 contrast ratio (WCAG AA). Dark text on light backgrounds is most readable for body copy. Always verify before shipping — poor contrast affects ~8% of your users.</p></>}>
      <div style={{padding:28,display:'grid',gridTemplateColumns:'280px 1fr',gap:24,maxWidth:960}}>
        <div className="card" style={{padding:20,display:'flex',flexDirection:'column',gap:16}}>
          <div className="section-label">Colors</div>
          {[{l:'Text Color',v:fg,s:setFg,id:'fc'},{l:'Background',v:bg,s:setBg,id:'bc'}].map(({l,v,s,id})=>(
            <div key={id}>
              <label htmlFor={id} style={{fontSize:13,fontWeight:600,color:'var(--ink-2)',display:'block',marginBottom:8}}>{l}</label>
              <div style={{display:'flex',gap:10}}>
                <input type="color" id={id} value={v} onChange={e=>s(e.target.value)} style={{width:44,height:44,borderRadius:'var(--radius)',flexShrink:0}} aria-label={l}/>
                <input type="text" value={v} onChange={e=>s(e.target.value)} className="input input-mono" style={{fontSize:14}}/>
              </div>
            </div>
          ))}
          <button onClick={()=>{setFg(bg);setBg(fg);}} className="btn btn-secondary" style={{fontSize:12}}>⇄ Swap Colors</button>
          <div style={{borderTop:'1.5px solid var(--border)',paddingTop:14}}>
            <div className="section-label" style={{marginBottom:10}}>Font Size</div>
            <div style={{display:'flex',flexWrap:'wrap',gap:5}}>
              {SIZES.map(s=>(
                <button key={s} onClick={()=>setSize(s)} className={`btn btn-sm ${size===s?'btn-primary':'btn-secondary'}`} style={{padding:'4px 8px',fontSize:11,minWidth:36}}>{s}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="section-label" style={{marginBottom:10}}>Font Weight</div>
            <div style={{display:'flex',gap:5}}>
              {WEIGHTS.map(({l,v})=>(
                <button key={v} onClick={()=>setWeight(v)} className={`btn btn-sm ${weight===v?'btn-primary':'btn-secondary'}`} style={{flex:1,fontSize:11}}>{l}</button>
              ))}
            </div>
          </div>
          <button onClick={()=>{setFg('#F6F6F4');setBg('#1A1A1A');}} className="btn btn-secondary" style={{fontSize:12}}>🌙 Dark Mode</button>
          <button onClick={()=>{setFg('#1A1A1A');setBg('#F6F6F4');}} className="btn btn-secondary" style={{fontSize:12}}>☀️ Light Mode</button>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <div className="card" style={{overflow:'hidden'}}>
            <div style={{background:bg,padding:'36px 32px',minHeight:220,transition:'background 0.15s'}} role="img" aria-label={`Preview: ${fg} text on ${bg} background`}>
              <div style={{fontFamily:'Inter,sans-serif',fontSize:32,fontWeight:800,color:fg,lineHeight:1.1,marginBottom:16,letterSpacing:'-0.03em'}}>Display Heading</div>
              <p style={{fontFamily:'Inter,sans-serif',fontSize:size,fontWeight:weight as 'bold'|'normal'|number,color:fg,lineHeight:1.65,maxWidth:500,marginBottom:12,transition:'font-size 0.15s'}}>{SAMPLE}</p>
              <p style={{fontFamily:'JetBrains Mono,monospace',fontSize:11,color:fg,opacity:0.6}}>Caption / metadata text · {size}px {weight}</p>
            </div>
            <div style={{borderTop:'1.5px solid var(--border)',padding:'14px 20px',background:'var(--bg-card)',display:'flex',alignItems:'center',gap:16,flexWrap:'wrap'}}>
              <div>
                <div className="section-label" style={{marginBottom:2}}>Contrast Ratio</div>
                <div style={{fontFamily:'JetBrains Mono,monospace',fontSize:32,fontWeight:700,color:aa?'#1A7A4A':'#C23B22',fontFeatureSettings:'"tnum" 1'}}>{ratio}:1</div>
              </div>
              <div style={{display:'flex',gap:8}}>
                <div style={{display:'flex',alignItems:'center',gap:6,padding:'8px 12px',borderRadius:'var(--radius)',background:aa?'#EDFAF3':'#FEF0EE',border:`1.5px solid ${aa?'#A8E6C3':'#F4BFB0'}`}}>
                  {aa?<CheckCircle size={15} color="#1A7A4A" strokeWidth={2.5}/>:<XCircle size={15} color="#C23B22" strokeWidth={2.5}/>}
                  <span style={{fontSize:12,fontWeight:700,color:aa?'#1A4A30':'#5A1A1A'}}>AA {aa?'Pass':'Fail'}</span>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:6,padding:'8px 12px',borderRadius:'var(--radius)',background:aaa?'#EDFAF3':'#FEF0EE',border:`1.5px solid ${aaa?'#A8E6C3':'#F4BFB0'}`}}>
                  {aaa?<CheckCircle size={15} color="#1A7A4A" strokeWidth={2.5}/>:<XCircle size={15} color="#C23B22" strokeWidth={2.5}/>}
                  <span style={{fontSize:12,fontWeight:700,color:aaa?'#1A4A30':'#5A1A1A'}}>AAA {aaa?'Pass':'Fail'}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="card" style={{padding:16}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
              <div className="section-label">CSS Output</div>
              <CopyButton value={css} label="Copy CSS" size="sm"/>
            </div>
            <pre className="mono" style={{fontSize:12,color:'var(--ink-2)',background:'var(--bg)',padding:'12px 14px',borderRadius:'var(--radius)',border:'1.5px solid var(--border)'}}>{css}</pre>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
