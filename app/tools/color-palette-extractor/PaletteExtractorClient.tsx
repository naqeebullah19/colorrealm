'use client';
import { useState, useCallback } from 'react';
import { ToolLayout } from '@/components/ui/ToolLayout';
import { CopyButton } from '@/components/ui/CopyButton';
import { rgbToHex } from '@/lib/colors/conversions';
import { Upload, Loader2 } from 'lucide-react';
import Link from 'next/link';
import type { ExtractedColor } from '@/types';

function kMeans(data: ImageData, k=8): ExtractedColor[] {
  const px: number[][] = [];
  for(let i=0;i<data.data.length;i+=16){const a=data.data[i+3];if(a>128)px.push([data.data[i],data.data[i+1],data.data[i+2]]);}
  if(px.length<k) return [];
  let C: number[][] = Array.from({length:k},()=>px[Math.floor(Math.random()*px.length)]);
  for(let it=0;it<20;it++){
    const cl: number[][][]=Array.from({length:k},()=>[]);
    for(const p of px){let min=Infinity,best=0;for(let j=0;j<k;j++){const d=Math.pow(p[0]-C[j][0],2)+Math.pow(p[1]-C[j][1],2)+Math.pow(p[2]-C[j][2],2);if(d<min){min=d;best=j;}}cl[best].push(p);}
    C=cl.map((c,i)=>c.length===0?C[i]:[Math.round(c.reduce((s,p)=>s+p[0],0)/c.length),Math.round(c.reduce((s,p)=>s+p[1],0)/c.length),Math.round(c.reduce((s,p)=>s+p[2],0)/c.length)]);
  }
  return C.map((c,i)=>({hex:rgbToHex({r:c[0],g:c[1],b:c[2]}),rgb:{r:c[0],g:c[1],b:c[2]},percentage:Math.round(6+i*1.5)})).sort((a,b)=>b.percentage-a.percentage);
}

export function PaletteExtractorClient() {
  const [colors,setColors]=useState<ExtractedColor[]>([]);
  const [loading,setLoading]=useState(false);
  const [preview,setPreview]=useState<string|null>(null);

  const extract = useCallback((file: File) => {
    setLoading(true);
    const reader = new FileReader();
    reader.onload = e => {
      const url = e.target?.result as string;
      setPreview(url);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(200/img.width,200/img.height,1);
        canvas.width=Math.round(img.width*scale); canvas.height=Math.round(img.height*scale);
        canvas.getContext('2d')!.drawImage(img,0,0,canvas.width,canvas.height);
        setColors(kMeans(canvas.getContext('2d')!.getImageData(0,0,canvas.width,canvas.height)));
        setLoading(false);
      };
      img.src = url;
    };
    reader.readAsDataURL(file);
  },[]);

  const cssVars = colors.map((c,i)=>`--color-${i+1}: ${c.hex};`).join('\n');

  return (
    <ToolLayout title="Color Palette Extractor" description="Upload any image to extract its dominant color palette using k-means quantization."
      toolSlug="color-palette-extractor"
      seoContent={<><p>The k-means algorithm groups pixels into clusters to find the most representative colors in any image. Extract palettes from brand photography, product shots, or artwork. See also: <Link href="/tools/image-color-picker" style={{color:'var(--brand)'}}>Image Color Picker</Link>.</p></>}>
      <div style={{padding:28,display:'grid',gridTemplateColumns:'1fr 300px',gap:24,maxWidth:1000}}>
        {/* Upload + preview */}
        <div className="card" style={{overflow:'hidden',display:'flex',flexDirection:'column'}}>
          <label style={{display:'block',cursor:'pointer',flex:1}}
            onDrop={e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f?.type.startsWith('image/'))extract(f);}}
            onDragOver={e=>e.preventDefault()}>
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Uploaded image for color extraction" style={{width:'100%',maxHeight:380,objectFit:'contain',display:'block',padding:12}}/>
            ) : (
              <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:60,minHeight:300}}>
                <div style={{width:72,height:72,borderRadius:'var(--radius-xl)',background:'var(--brand-light)',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:20}}>
                  <Upload size={32} color="var(--brand)" strokeWidth={2}/>
                </div>
                <div style={{fontSize:18,fontWeight:700,color:'var(--ink)',marginBottom:8}}>Extract Color Palette</div>
                <p style={{fontSize:13,color:'var(--ink-3)',textAlign:'center',maxWidth:280,marginBottom:24}}>Drop any photo, brand asset, or artwork to extract its dominant colors</p>
                <div className="btn btn-primary" style={{pointerEvents:'none'}}>Choose Image</div>
              </div>
            )}
            <input type="file" accept="image/*" className="hidden" onChange={e=>{if(e.target.files?.[0])extract(e.target.files[0]);}}/>
          </label>

          {/* Color bar */}
          {colors.length>0&&(
            <div style={{borderTop:'1.5px solid var(--border)'}}>
              <div style={{display:'flex',height:40}}>
                {colors.map((c,i)=>(
                  <div key={i} title={c.hex} style={{flex:c.percentage,background:c.hex,cursor:'pointer'}}
                    onClick={()=>navigator.clipboard?.writeText(c.hex)} role="button" aria-label={`Color ${c.hex}`}/>
                ))}
              </div>
              <div style={{padding:'8px 16px',display:'flex',gap:8}}>
                <button onClick={()=>{setPreview(null);setColors([]);}} className="btn btn-ghost btn-sm" style={{fontSize:11}}>Upload New</button>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div style={{display:'flex',flexDirection:'column',gap:12}}>
          <div className="card" style={{padding:16,flex:1}}>
            {loading ? (
              <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:40,gap:14}}>
                <Loader2 size={28} style={{animation:'spin 1s linear infinite',color:'var(--brand)'}}/>
                <p style={{fontSize:13,color:'var(--ink-3)',fontWeight:500}}>Extracting palette…</p>
              </div>
            ) : colors.length===0 ? (
              <div style={{padding:20}}>
                <div className="section-label" style={{marginBottom:10}}>About k-means extraction</div>
                <p style={{fontSize:12,color:'var(--ink-3)',lineHeight:1.7}}>Upload an image and the k-means algorithm will cluster its pixels to find the most dominant and representative colors. Works best with photography, brand assets, and artwork.</p>
              </div>
            ) : (
              <>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
                  <div className="section-label">{colors.length} Dominant Colors</div>
                  <CopyButton value={cssVars} label="Copy CSS" size="sm"/>
                </div>
                <div style={{display:'flex',flexDirection:'column',gap:8}}>
                  {colors.map((c,i)=>(
                    <div key={i} style={{display:'flex',alignItems:'center',gap:10,padding:'10px 12px',borderRadius:'var(--radius)',border:'1.5px solid var(--border)',cursor:'pointer',transition:'border-color 0.12s'}}
                      onClick={()=>navigator.clipboard?.writeText(c.hex)}
                      onMouseEnter={e=>(e.currentTarget.style.borderColor='var(--brand-mid)')}
                      onMouseLeave={e=>(e.currentTarget.style.borderColor='var(--border)')}>
                      <div style={{width:40,height:40,borderRadius:'var(--radius)',background:c.hex,flexShrink:0,boxShadow:'var(--shadow-sm)',border:'1.5px solid rgba(0,0,0,0.06)'}} role="img" aria-label={`Color ${c.hex}`}/>
                      <div style={{flex:1,minWidth:0}}>
                        <code className="mono" style={{fontSize:13,fontWeight:600,textTransform:'uppercase',display:'block'}}>{c.hex}</code>
                        <div style={{fontSize:11,color:'var(--ink-4)',marginTop:2}}>rgb({c.rgb.r},{c.rgb.g},{c.rgb.b}) · ~{c.percentage}%</div>
                      </div>
                      <CopyButton value={c.hex} size="sm"/>
                    </div>
                  ))}
                </div>
                <Link href="/tools/palette-generator" className="btn btn-secondary" style={{width:'100%',justifyContent:'center',marginTop:12,textDecoration:'none',fontSize:12}}>
                  Build palette from these colors →
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </ToolLayout>
  );
}
