'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { hsvToRgb, rgbToHex, hexToHsv, hexToHsl, hexToCmyk, rgbToCss, hslToCss } from '@/lib/colors/conversions';
import { getNearestColorName } from '@/lib/colors/colorNames';

const SIZE = 240;

export function ColorPickerClient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hue, setHue] = useState(10);
  const [sat, setSat] = useState(75);
  const [val, setVal] = useState(91);
  const [dragging, setDragging] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);

  const rgb = hsvToRgb({ h:hue, s:sat, v:val });
  const hex = rgbToHex(rgb);
  const hsl = hexToHsl(hex);
  const cmyk = hexToCmyk(hex);
  const name = getNearestColorName(hex);

  const draw = useCallback(() => {
    const c = canvasRef.current; if(!c) return;
    const ctx = c.getContext('2d'); if(!ctx) return;
    const hueHex = rgbToHex(hsvToRgb({h:hue,s:100,v:100}));
    const gS = ctx.createLinearGradient(0,0,SIZE,0);
    gS.addColorStop(0,'#fff'); gS.addColorStop(1,hueHex);
    ctx.fillStyle=gS; ctx.fillRect(0,0,SIZE,SIZE);
    const gV = ctx.createLinearGradient(0,0,0,SIZE);
    gV.addColorStop(0,'rgba(0,0,0,0)'); gV.addColorStop(1,'#000');
    ctx.fillStyle=gV; ctx.fillRect(0,0,SIZE,SIZE);
    const cx=(sat/100)*SIZE, cy=(1-val/100)*SIZE;
    ctx.beginPath(); ctx.arc(cx,cy,9,0,Math.PI*2);
    ctx.strokeStyle='rgba(255,255,255,0.9)'; ctx.lineWidth=2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx,cy,7,0,Math.PI*2);
    ctx.strokeStyle='rgba(0,0,0,0.3)'; ctx.lineWidth=1; ctx.stroke();
  }, [hue, sat, val]);

  useEffect(() => { draw(); }, [draw]);

  const handleCanvas = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current; if(!c) return;
    const r = c.getBoundingClientRect();
    setSat(Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*100));
    setVal(Math.round((1-Math.max(0,Math.min(1,(e.clientY-r.top)/r.height)))*100));
  };

  const pick = () => setRecent(p=>[hex,...p.filter(h=>h!==hex)].slice(0,8));

  return (
    <ToolLayout title="Color Picker" description="Pick any color visually using the HSB wheel. Get HEX, RGB, HSL, and CMYK instantly."
      toolSlug="color-picker"
      seoContent={<><p>The HSB (Hue, Saturation, Brightness) color model makes it easy to select any color visually. Use the hue bar to choose the base color, then drag within the canvas to fine-tune saturation and brightness.</p></>}>

      <div style={{ padding:28, display:'grid', gridTemplateColumns:'auto 1fr', gap:28, maxWidth:860 }}>

        {/* Picker panel */}
        <div style={{ display:'flex', flexDirection:'column', gap:16, width:280 }}>
          {/* Canvas */}
          <div style={{ borderRadius:'var(--radius-lg)', overflow:'hidden', boxShadow:'var(--shadow)', border:'1.5px solid var(--border)' }}>
            <canvas ref={canvasRef} width={SIZE} height={SIZE}
              style={{ display:'block', cursor:'crosshair', width:'100%' }}
              onMouseDown={e=>{setDragging(true);handleCanvas(e);pick();}}
              onMouseMove={e=>{if(dragging)handleCanvas(e);}}
              onMouseUp={()=>{setDragging(false);pick();}}
              onMouseLeave={()=>setDragging(false)}
              role="application" aria-label="Color picker canvas" />
          </div>

          {/* Hue slider */}
          <div style={{ position:'relative', height:20, borderRadius:99, background:'linear-gradient(to right,#ff0000,#ffff00,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)', boxShadow:'var(--shadow-sm)', cursor:'pointer' }}>
            <input type="range" min={0} max={360} value={hue} onChange={e=>setHue(Number(e.target.value))}
              style={{ position:'absolute', inset:0, width:'100%', opacity:0, cursor:'pointer', height:'100%', margin:0 }} aria-label="Hue" />
            <div style={{ position:'absolute', top:'50%', left:`calc(${(hue/360)*100}% - 10px)`, width:20, height:20, borderRadius:'50%', background:rgbToHex(hsvToRgb({h:hue,s:100,v:100})), border:'2.5px solid white', transform:'translateY(-50%)', boxShadow:'0 1px 4px rgba(0,0,0,0.3)', pointerEvents:'none' }} />
          </div>

          {/* Hex input */}
          <div style={{ display:'flex', gap:10, alignItems:'center' }}>
            <input type="color" value={hex} onChange={e=>{const h=hexToHsv(e.target.value);setHue(h.h);setSat(h.s);setVal(h.v);}}
              style={{ width:44, height:44, borderRadius:'var(--radius)', flexShrink:0 }} aria-label="Color input" />
            <input type="text" defaultValue={hex} className="input input-mono"
              style={{ fontSize:16, fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase' }}
              onBlur={e=>{const v=e.target.value.startsWith('#')?e.target.value:'#'+e.target.value; if(/^#[0-9a-fA-F]{6}$/.test(v)){const h=hexToHsv(v);setHue(h.h);setSat(h.s);setVal(h.v);}}}
              aria-label="HEX color code" />
          </div>

          {/* Recent */}
          {recent.length>0 && (
            <div>
              <div className="section-label" style={{marginBottom:8}}>Recently Picked</div>
              <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                {recent.map((h,i)=>(
                  <button key={i} onClick={()=>{const hsv=hexToHsv(h);setHue(hsv.h);setSat(hsv.s);setVal(hsv.v);}} title={h} aria-label={`Select ${h}`}
                    style={{width:32,height:32,borderRadius:'var(--radius-sm)',background:h,border:'1.5px solid var(--border)',cursor:'pointer',transition:'transform 0.1s'}}
                    onMouseEnter={e=>(e.currentTarget.style.transform='scale(1.1)')}
                    onMouseLeave={e=>(e.currentTarget.style.transform='scale(1)')} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Output panel */}
        <div className="card" style={{ padding:24 }}>
          {/* Big swatch */}
          <div style={{ height:100, borderRadius:'var(--radius-lg)', background:hex, marginBottom:16, boxShadow:'var(--shadow)', transition:'background 0.15s' }} role="img" aria-label={`Selected color ${hex}`} />
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
            <div>
              <div style={{ fontFamily:'JetBrains Mono,monospace', fontSize:22, fontWeight:700, color:'var(--ink)', textTransform:'uppercase', letterSpacing:'0.04em' }}>{hex}</div>
              <div style={{ fontSize:12, color:'var(--ink-4)', marginTop:2 }}>≈ {name}</div>
            </div>
            <CopyButton value={hex.toUpperCase()} label="Copy HEX" />
          </div>

          <div className="section-label" style={{marginBottom:12}}>All Formats</div>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {[
              {l:'RGB', v:rgbToCss(rgb)},
              {l:'HSL', v:hslToCss(hsl)},
              {l:'CMYK', v:`cmyk(${cmyk.c}%,${cmyk.m}%,${cmyk.y}%,${cmyk.k}%)`},
              {l:'H', v:`${hue}°`},{l:'S', v:`${sat}%`},{l:'V', v:`${val}%`},
            ].map(({l,v})=>(
              <div key={l} className="output-row">
                <span style={{fontSize:11,fontWeight:700,color:'var(--brand)',textTransform:'uppercase',width:44,flexShrink:0}}>{l}</span>
                <code className="mono" style={{flex:1,fontSize:12,color:'var(--ink-2)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{v}</code>
                <CopyButton value={v} size="sm" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
