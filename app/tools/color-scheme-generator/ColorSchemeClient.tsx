'use client';
import { useState } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { generateShadeScale } from '@/lib/colors/shades';
import { hexToHsl, hslToHex } from '@/lib/colors/conversions';
const KEYS=['50','100','200','300','400','500','600','700','800','900','950'];
type Scale='primary'|'secondary'|'accent'|'neutral'|'success'|'warning'|'danger';
const derive=(hex:string,hd:number,sd=0)=>{const h=hexToHsl(hex);return hslToHex({h:((h.h+hd)%360+360)%360,s:Math.max(0,Math.min(100,h.s+sd)),l:h.l});};
export function ColorSchemeClient() {
  const [seed,setSeed]=useState('#E8533A');const [tab,setTab]=useState<'scales'|'preview'|'export'>('scales');
  const scales:Record<Scale,Record<string,string>>={
    primary:generateShadeScale(seed),secondary:generateShadeScale(derive(seed,30)),accent:generateShadeScale(derive(seed,180)),
    neutral:generateShadeScale(derive(seed,0,-80)),success:generateShadeScale('#2A9D8F'),warning:generateShadeScale('#E9C46A'),danger:generateShadeScale('#E8533A'),
  };
  const cssAll=Object.entries(scales).map(([n,s])=>KEYS.map(k=>`  --${n}-${k}: ${s[k]};`).join('\n')).join('\n');
  return (
    <ToolLayout title="Color Scheme Generator" description="Generate a complete 7-scale design system from any seed color." toolSlug="color-scheme-generator"
      seoContent={<><p>A complete design system includes primary, secondary, accent, neutral, and semantic (success/warning/danger) color scales. Each scale has 11 shades from 50 to 950 for fine-grained control over all UI states.</p></>}>
      <div style={{padding:28,display:'grid',gridTemplateColumns:'220px 1fr',gap:24,maxWidth:1000}}>
        <div className="card" style={{padding:20,display:'flex',flexDirection:'column',gap:16}}>
          <div className="section-label">Seed Color</div>
          <div style={{display:'flex',gap:8}}>
            <input type="color" value={seed} onChange={e=>setSeed(e.target.value)} style={{width:44,height:44,borderRadius:'var(--radius)',flexShrink:0}} aria-label="Seed color"/>
            <input type="text" value={seed} onChange={e=>setSeed(e.target.value)} className="input input-mono" style={{fontSize:14}}/>
          </div>
          <div style={{height:60,borderRadius:'var(--radius-lg)',background:seed,boxShadow:'var(--shadow-sm)'}} role="img" aria-label={`Seed: ${seed}`}/>
          <div style={{borderTop:'1.5px solid var(--border)',paddingTop:14}}>
            <div className="section-label" style={{marginBottom:10}}>View</div>
            {(['scales','preview','export'] as const).map(t=>(
              <button key={t} onClick={()=>setTab(t)} className={`btn btn-sm ${tab===t?'btn-primary':'btn-ghost'}`} style={{display:'block',width:'100%',marginBottom:4,textTransform:'capitalize',justifyContent:'flex-start'}}>{t}</button>
            ))}
          </div>
          <CopyButton value={`:root {\n${cssAll}\n}`} label="Copy All CSS" className="w-full"/>
        </div>
        <div className="card" style={{padding:20,overflowY:'auto',maxHeight:'calc(100vh - 200px)'}}>
          {tab==='scales'&&(
            <div style={{display:'flex',flexDirection:'column',gap:16}}>
              {Object.entries(scales).map(([n,s])=>(
                <div key={n}>
                  <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:8}}>
                    <span style={{fontSize:13,fontWeight:700,color:'var(--ink)',textTransform:'capitalize'}}>{n}</span>
                    <CopyButton value={KEYS.map(k=>`--${n}-${k}: ${s[k]};`).join('\n')} label="Copy CSS" size="sm"/>
                  </div>
                  <div style={{display:'flex',height:32,borderRadius:'var(--radius)',overflow:'hidden',boxShadow:'var(--shadow-sm)'}}>
                    {KEYS.map(k=>(
                      <div key={k} title={`${n}-${k}: ${s[k]}`} style={{flex:1,background:s[k],cursor:'pointer',transition:'flex 0.15s'}}
                        onClick={()=>navigator.clipboard?.writeText(s[k])}
                        onMouseEnter={e=>(e.currentTarget.style.flex='1.5')}
                        onMouseLeave={e=>(e.currentTarget.style.flex='1')} role="button" aria-label={`${n}-${k}: ${s[k]}`}/>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab==='preview'&&(
            <div style={{display:'flex',flexDirection:'column',gap:16}}>
              <div className="section-label">UI Preview</div>
              <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                {['600','500','400','200','100'].map(shade=>(
                  <button key={shade} style={{padding:'8px 18px',background:scales.primary[shade],border:'none',borderRadius:'var(--radius)',cursor:'pointer',fontFamily:'Inter,sans-serif',fontSize:13,fontWeight:600,color:parseInt(shade)>300?'#fff':'#1A1A1A',boxShadow:'var(--shadow-sm)'}}>
                    {shade}
                  </button>
                ))}
              </div>
              <div style={{display:'flex',gap:8}}>
                {(['success','warning','danger'] as Scale[]).map(type=>(
                  <span key={type} style={{padding:'4px 12px',borderRadius:99,background:scales[type]['100'],border:`1.5px solid ${scales[type]['300']}`,fontSize:12,fontWeight:700,textTransform:'capitalize',color:scales[type]['800']}}>{type}</span>
                ))}
              </div>
            </div>
          )}
          {tab==='export'&&(
            <div>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:10}}>
                <div className="section-label">CSS Variables</div>
                <CopyButton value={`:root {\n${cssAll}\n}`} size="sm"/>
              </div>
              <pre className="mono" style={{fontSize:10,color:'var(--ink-2)',background:'var(--bg)',padding:16,borderRadius:'var(--radius)',border:'1.5px solid var(--border)',maxHeight:400,overflow:'auto',whiteSpace:'pre-wrap'}}>{`:root {\n${cssAll}\n}`}</pre>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
