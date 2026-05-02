'use client';
import { useState } from 'react';
import { copyToClipboard } from '@/lib/utils/clipboard';
interface ColorSwatchProps { hex: string; size?: number|string; showHex?: boolean; onClick?: (hex: string) => void; className?: string; label?: string; }
export function ColorSwatch({ hex, size=40, showHex=false, onClick, className='', label }: ColorSwatchProps) {
  const [copied, setCopied] = useState(false);
  const handle = async () => {
    if (onClick) onClick(hex);
    else { await copyToClipboard(hex); setCopied(true); setTimeout(()=>setCopied(false),1500); }
  };
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6 }} className={className}>
      <button onClick={handle} className="swatch" aria-label={`Color ${hex} — click to copy`}
        style={{ width:size, height:size, background:hex, minWidth:size, minHeight:size }}>
        {copied && <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(0,0,0,0.3)', borderRadius:'inherit' }}>
          <span style={{ color:'#fff', fontSize:14, fontWeight:700 }}>✓</span>
        </div>}
      </button>
      {showHex && <span className="mono" style={{ fontSize:11, color:'var(--ink-3)' }}>{hex}</span>}
      {label && !showHex && <span style={{ fontSize:11, color:'var(--ink-4)' }}>{label}</span>}
    </div>
  );
}
