'use client';
import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TOOLS } from '@/config/tools';
import { ChevronRight } from 'lucide-react';

const ICONS: Record<string, string> = {
  'color-picker':'🎨','palette-generator':'🎭','gradient-generator':'🌈','color-scheme-generator':'🖼',
  'box-shadow-generator':'🌫','color-blend':'🔀','random-color-generator':'🎲','tailwind-shade-generator':'🌊',
  'hex-to-rgb':'🔄','hex-to-hsl':'🔄','rgb-to-hsl':'🔄','opacity-previewer':'💧',
  'contrast-checker':'♿','color-palette-extractor':'📸','image-color-picker':'🔬','text-color-preview':'📝','color-blindness-simulator':'👁',
};

interface ToolLayoutProps { title: string; description: string; children: ReactNode; seoContent?: ReactNode; toolSlug: string; }

export function ToolLayout({ title, description, children, seoContent, toolSlug }: ToolLayoutProps) {
  const path = usePathname();

  return (
    <div style={{ display:'flex', minHeight:'calc(100vh - var(--nav-h))' }}>

      {/* Sidebar */}
      <aside aria-label="Tool navigation"
        style={{ width:240, flexShrink:0, background:'var(--bg-card)', borderRight:'1.5px solid var(--border)', display:'flex', flexDirection:'column', position:'sticky', top:'var(--nav-h)', height:'calc(100vh - var(--nav-h))', overflowY:'auto' }}
        className="hidden lg:flex">
        <div style={{ padding:'16px 12px 8px' }}>
          <div className="section-label" style={{ padding:'0 6px', marginBottom:8 }}>All Tools</div>
          <nav>
            {TOOLS.map(tool => {
              const active = path === `/tools/${tool.slug}`;
              return (
                <Link key={tool.id} href={`/tools/${tool.slug}`}
                  className={`tool-item ${active ? 'active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  aria-label={`${tool.name}: ${tool.description}`}>
                  <span style={{ fontSize:16 }} aria-hidden="true">{ICONS[tool.slug] || '🛠'}</span>
                  <span style={{ fontSize:13, lineHeight:1.3 }}>{tool.name}</span>
                  {tool.badge && (
                    <span className={`badge ${tool.badge==='new'?'badge-success':'badge-brand'}`} style={{ marginLeft:'auto', fontSize:9, padding:'2px 7px' }}>
                      {tool.badge==='new'?'NEW':'★'}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex:1, minWidth:0 }}>

        {/* Tool header */}
        <div style={{ borderBottom:'1.5px solid var(--border)', background:'var(--bg-card)', padding:'16px 28px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div>
            <nav aria-label="Breadcrumb" style={{ display:'flex', alignItems:'center', gap:4, marginBottom:4 }}>
              <Link href="/" style={{ fontSize:12, color:'var(--ink-4)', textDecoration:'none' }}>Color Realm</Link>
              <ChevronRight size={12} color="var(--ink-4)" />
              <span style={{ fontSize:12, color:'var(--ink-3)' }}>{title}</span>
            </nav>
            <h1 style={{ fontFamily:'Inter', fontSize:20, fontWeight:800, color:'var(--ink)', letterSpacing:'-0.02em', marginBottom:2 }}>{title}</h1>
            <p style={{ fontSize:13, color:'var(--ink-3)', maxWidth:500 }}>{description}</p>
          </div>
        </div>

        {/* Tool content */}
        {children}

        {/* SEO content */}
        {seoContent && (
          <div style={{ borderTop:'1.5px solid var(--border)', padding:'40px 28px', background:'var(--bg-card)' }}>
            <div style={{ maxWidth:760, color:'var(--ink-3)', fontSize:14, lineHeight:1.75 }}>
              {seoContent}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
