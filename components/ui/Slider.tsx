'use client';
interface SliderProps { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; unit?: string; className?: string; }
export function Slider({ label, value, min, max, step=1, onChange, unit='', className='' }: SliderProps) {
  return (
    <div className={className}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
        <label className="section-label">{label}</label>
        <span className="mono" style={{ fontSize:13, fontWeight:500, color:'var(--ink-2)' }}>{value}{unit}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))} />
    </div>
  );
}
