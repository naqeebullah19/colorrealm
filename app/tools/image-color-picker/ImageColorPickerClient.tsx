'use client';
import { useState, useRef, useCallback } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { rgbToHex, hexToHsl, hslToCss } from '@/lib/colors/conversions';
import { Upload, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

export function ImageColorPickerClient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [hover, setHover] = useState('#E8533A');
  const [picked, setPicked] = useState<string|null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({x:0,y:0});

  const loadImage = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const c = canvasRef.current!;
        c.width=img.naturalWidth; c.height=img.naturalHeight;
        c.getContext('2d')!.drawImage(img,0,0);
        setLoaded(true);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  },[]);

  const getColor = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const c=canvasRef.current; if(!c||!loaded) return null;
    const r=c.getBoundingClientRect();
    const x=Math.floor(((e.clientX-r.left)/r.width)*c.width);
    const y=Math.floor(((e.clientY-r.top)/r.height)*c.height);
    setPos({x,y});
    const [rv,gv,bv]=c.getContext('2d')!.getImageData(x,y,1,1).data;
    return rgbToHex({r:rv,g:gv,b:bv});
  };

  const displayColor = picked||hover;
  const hsl = hexToHsl(displayColor);
  const textOnColor = hsl.l>55?'rgba(0,0,0,0.75)':'rgba(255,255,255,0.95)';

  return (
    <ToolLayout title="Image Color Picker" description="Upload any image and click any pixel to extract its exact color code."
      toolSlug="image-color-picker"
      seoContent={<><p>The image color picker lets you sample precise color values from any photo, logo, or screenshot. Hover to preview, click to lock the color, then copy HEX, RGB, or HSL for use in your design or code.</p></>}>
      <div style={{padding:28,display:'grid',gridTemplateColumns:'1fr 260px',gap:24,maxWidth:1000}}>
        {/* Canvas */}
        <div className="card" style={{overflow:'hidden',display:'flex',flexDirection:'column'}}>
          {!loaded ? (
            <label style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:60,cursor:'pointer',minHeight:360}}
              onDrop={e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f?.type.startsWith('image/'))loadImage(f);}}
              onDragOver={e=>e.preventDefault()}>
              <div style={{width:64,height:64,borderRadius:'var(--radius-xl)',background:'var(--brand-light)',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:20,boxShadow:'0 2px 12px rgba(232,83,58,0.15)'}}>
                <Upload size={28} color="var(--brand)" strokeWidth={2}/>
              </div>
              <div style={{fontSize:18,fontWeight:700,color:'var(--ink)',marginBottom:8}}>Upload an image</div>
              <p style={{fontSize:13,color:'var(--ink-3)',textAlign:'center',maxWidth:280,marginBottom:24}}>Drop any photo, logo, or screenshot to start picking colors from it</p>
              <div className="btn btn-primary" style={{pointerEvents:'none'}}>Choose File</div>
              <input type="file" accept="image/*" className="hidden" onChange={e=>{if(e.target.files?.[0])loadImage(e.target.files[0]);}}/>
            </label>
          ) : (
            <>
              <div style={{overflow:'auto',flex:1,cursor:'crosshair',minHeight:300,position:'relative'}}>
                <canvas ref={canvasRef}
                  style={{display:'block',width:`${100*zoom}%`,maxWidth:'none',cursor:'crosshair'}}
                  onMouseMove={e=>{const c=getColor(e);if(c)setHover(c);}}
                  onClick={e=>{const c=getColor(e);if(c){setPicked(c);setHistory(p=>[c,...p.filter(h=>h!==c)].slice(0,8));}}}
                  role="application" aria-label="Image canvas — click to pick color"/>
              </div>
              <div style={{borderTop:'1.5px solid var(--border)',padding:'10px 16px',display:'flex',alignItems:'center',gap:8,background:'var(--bg-card)'}}>
                <button onClick={()=>setZoom(z=>Math.min(z+0.5,4))} className="btn btn-secondary btn-sm" style={{padding:'5px 8px'}} aria-label="Zoom in"><ZoomIn size={14}/></button>
                <button onClick={()=>setZoom(z=>Math.max(z-0.5,0.5))} className="btn btn-secondary btn-sm" style={{padding:'5px 8px'}} aria-label="Zoom out"><ZoomOut size={14}/></button>
                <span style={{fontSize:12,color:'var(--ink-3)',fontFamily:'JetBrains Mono,monospace'}}>{Math.round(zoom*100)}%</span>
                <div style={{flex:1}}/>
                <span style={{fontSize:11,color:'var(--ink-4)',fontFamily:'JetBrains Mono,monospace'}}>X:{pos.x} Y:{pos.y}</span>
                <button onClick={()=>{setLoaded(false);setPicked(null);setHistory([]);}} className="btn btn-ghost btn-sm" style={{gap:6}}><RotateCcw size={13}/> Reset</button>
              </div>
            </>
          )}
        </div>

        {/* Output sidebar */}
        <div style={{display:'flex',flexDirection:'column',gap:12}}>
          {/* Color display */}
          <div className="card" style={{overflow:'hidden'}}>
            <div style={{height:80,background:displayColor,transition:'background 0.1s',position:'relative'}} role="img" aria-label={`Active color: ${displayColor}`}>
              <div style={{position:'absolute',top:8,right:8}}>
                <span style={{padding:'3px 8px',borderRadius:99,background:'rgba(0,0,0,0.25)',fontSize:10,fontWeight:700,color:textOnColor,backdropFilter:'blur(4px)'}}>
                  {picked?'🔒 Locked':'👁 Live'}
                </span>
              </div>
            </div>
            <div style={{padding:14}}>
              <div style={{fontFamily:'JetBrains Mono,monospace',fontSize:18,fontWeight:700,textTransform:'uppercase',color:'var(--ink)',marginBottom:2}}>{displayColor.toUpperCase()}</div>
              {picked&&<p style={{fontSize:11,color:'var(--ink-4)',marginBottom:10}}>Click canvas to pick a new color</p>}
              <div style={{display:'flex',flexDirection:'column',gap:6}}>
                {[
                  {l:'HEX',v:displayColor.toUpperCase()},
                  {l:'RGB',v:`rgb(${parseInt(displayColor.slice(1,3),16)}, ${parseInt(displayColor.slice(3,5),16)}, ${parseInt(displayColor.slice(5,7),16)})`},
                  {l:'HSL',v:hslToCss(hsl)},
                ].map(({l,v})=>(
                  <div key={l} className="output-row" style={{padding:'8px 10px'}}>
                    <span style={{fontSize:10,fontWeight:700,color:'var(--brand)',textTransform:'uppercase',width:36,flexShrink:0}}>{l}</span>
                    <code className="mono" style={{flex:1,fontSize:11,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{v}</code>
                    <CopyButton value={v} size="sm"/>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* History */}
          {history.length>0&&(
            <div className="card" style={{padding:14}}>
              <div className="section-label" style={{marginBottom:10}}>Pick History</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
                {history.map((h,i)=>(
                  <button key={i} onClick={()=>setPicked(h)} title={h} aria-label={`Select ${h}`}
                    style={{width:32,height:32,borderRadius:'var(--radius-sm)',background:h,border:`1.5px solid ${picked===h?'var(--brand)':'var(--border)'}`,cursor:'pointer',transition:'transform 0.1s'}}
                    onMouseEnter={e=>(e.currentTarget.style.transform='scale(1.1)')}
                    onMouseLeave={e=>(e.currentTarget.style.transform='scale(1)')}/>
                ))}
              </div>
            </div>
          )}

          {!loaded&&(
            <div className="card" style={{padding:16}}>
              <div className="section-label" style={{marginBottom:10}}>How it works</div>
              <ol style={{fontSize:12,color:'var(--ink-3)',lineHeight:1.8,paddingLeft:16}}>
                <li>Upload any image file</li>
                <li>Hover over any pixel to preview its color</li>
                <li>Click to lock and copy the color code</li>
                <li>Use zoom controls for precision picking</li>
              </ol>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
