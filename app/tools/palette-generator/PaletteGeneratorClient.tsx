'use client';
import { useState, useEffect, useCallback } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { generateHarmony } from '@/lib/colors/palettes';
import { hexToHsl } from '@/lib/colors/conversions';
import { Lock, Unlock, Shuffle, Share2 } from 'lucide-react';
import type { HarmonyType } from '@/types';

const HARMONIES: HarmonyType[] = ['complementary','analogous','triadic','split-complementary','tetradic','monochromatic'];
const rnd = () => '#'+Math.floor(Math.random()*0xFFFFFF).toString(16).padStart(6,'0');

export function PaletteGeneratorClient() {
  const [seed, setSeed] = useState('#E8533A');
  const [harmony, setHarmony] = useState<HarmonyType>('analogous');
  const [palette, setPalette] = useState<string[]>([]);
  const [locked, setLocked] = useState<boolean[]>([]);

  const generate = useCallback(() => {
    const base = rnd();
    const c = generateHarmony(base, harmony);
    setSeed(base);
    setPalette(prev => c.map((col,i) => locked[i]?(prev[i]??col):col));
    setLocked(prev => c.map((_,i) => prev[i]??false));
  }, [harmony, locked]);

  useEffect(() => {
    const c = generateHarmony(seed, harmony);
    setPalette(c); setLocked(c.map(()=>false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [harmony]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.code==='Space'&&e.target===document.body){e.preventDefault();generate();} };
    window.addEventListener('keydown',h); return ()=>window.removeEventListener('keydown',h);
  }, [generate]);

  const getText = (h: string) => hexToHsl(h).l>55?'rgba(0,0,0,0.75)':'rgba(255,255,255,0.9)';
  const cssVars = palette.map((h,i)=>`--color-${i+1}: ${h};`).join('\n');

  return (
    <ToolLayout title="Color Palette Generator" description="Generate beautiful color palettes from any seed color. Lock swatches and press spacebar to regenerate."
      toolSlug="palette-generator"
      seoContent={<><h2 style={{fontSize:15,fontWeight:700,color:'var(--ink)',marginBottom:8}}>Color Harmony Explained</h2><p>Complementary colors sit opposite on the color wheel for maximum contrast. Analogous colors sit adjacent for a harmonious, natural feel. Triadic uses three evenly spaced colors for vibrant balance.</p></>}>

      {/* Full-width palette strip — just like coolors.co */}
      <div style={{ height:300, display:'flex', borderBottom:'1.5px solid var(--border)' }}>
        {palette.map((hex, i) => (
          <div key={i} style={{ flex:1, background:hex, position:'relative', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'flex-end', paddingBottom:20, cursor:'pointer', transition:'flex 0.25s' }}
            onClick={() => navigator.clipboard?.writeText(hex)} role="button" aria-label={`Color ${hex} — click to copy`}
            onMouseEnter={e => (e.currentTarget.style.flex='1.4')}
            onMouseLeave={e => (e.currentTarget.style.flex='1')}>
            {/* Lock button */}
            <button onClick={e=>{e.stopPropagation();setLocked(p=>p.map((v,j)=>j===i?!v:v));}}
              style={{ position:'absolute', top:14, right:14, background:'rgba(0,0,0,0.22)', border:'none', borderRadius:'50%', width:32, height:32, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', backdropFilter:'blur(4px)', transition:'background 0.15s' }}
              aria-label={locked[i]?'Unlock color':'Lock color'}
              onMouseEnter={e=>(e.currentTarget.style.background='rgba(0,0,0,0.45)')}
              onMouseLeave={e=>(e.currentTarget.style.background='rgba(0,0,0,0.22)')}>
              {locked[i] ? <Lock size={14} color="white" strokeWidth={2.5}/> : <Unlock size={14} color="rgba(255,255,255,0.8)" strokeWidth={2}/>}
            </button>
            {/* Hex label */}
            <span style={{ fontFamily:'JetBrains Mono,monospace', fontSize:12, fontWeight:600, color:getText(hex), background:'rgba(0,0,0,0.15)', padding:'4px 10px', borderRadius:99, backdropFilter:'blur(4px)', textTransform:'uppercase', letterSpacing:'0.04em' }}>
              {hex}
            </span>
          </div>
        ))}
      </div>

      {/* Controls bar */}
      <div style={{ background:'var(--bg-card)', borderBottom:'1.5px solid var(--border)', padding:'14px 28px', display:'flex', alignItems:'center', gap:12, flexWrap:'wrap' }}>
        {/* Harmony selector */}
        <div style={{ display:'flex', gap:4 }}>
          {HARMONIES.map(h => (
            <button key={h} onClick={()=>setHarmony(h)}
              className={`btn btn-sm ${harmony===h?'btn-primary':'btn-secondary'}`}
              style={{ textTransform:'capitalize', fontSize:12 }}>
              {h.replace('-',' ')}
            </button>
          ))}
        </div>
        <div style={{ flex:1 }} />
        <button onClick={generate} className="btn btn-primary" style={{ gap:7 }}>
          <Shuffle size={15} strokeWidth={2.2} /> Generate
          <span style={{ fontSize:11, opacity:0.75 }}>[Space]</span>
        </button>
        <CopyButton value={cssVars} label="CSS Variables" />
        <CopyButton value={palette.join(', ')} label="All HEX" />
        <button className="btn btn-secondary" style={{ gap:7 }}
          onClick={() => navigator.clipboard?.writeText(`${window.location.origin}/tools/palette-generator?colors=${palette.join(',')}`)}>
          <Share2 size={14} /> Share
        </button>
      </div>

      {/* Swatch details */}
      <div style={{ padding:'24px 28px', display:'grid', gridTemplateColumns:`repeat(${palette.length},1fr)`, gap:12 }}>
        {palette.map((hex, i) => {
          const hsl = hexToHsl(hex);
          return (
            <div key={i} className="card" style={{ padding:14, display:'flex', flexDirection:'column', gap:8 }}>
              <div style={{ width:'100%', aspectRatio:'1', borderRadius:'var(--radius)', background:hex, boxShadow:'var(--shadow-sm)', cursor:'pointer' }}
                onClick={() => navigator.clipboard?.writeText(hex)} role="button" aria-label={`Copy ${hex}`} />
              <code className="mono" style={{ fontSize:11, fontWeight:600, color:'var(--ink-2)', textTransform:'uppercase' }}>{hex}</code>
              <div style={{ fontSize:10, color:'var(--ink-4)' }}>H:{hsl.h}° S:{hsl.s}% L:{hsl.l}%</div>
              <CopyButton value={hex} size="sm" className="w-full" />
            </div>
          );
        })}
      </div>
    </ToolLayout>
  );
}
