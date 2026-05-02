// lib/colors/gradients.ts — CSS gradient builders
import type { GradientConfig, ColorStop } from '@/types';

export function buildLinearGradient(config: GradientConfig): string {
  const stops = config.stops
    .sort((a, b) => a.position - b.position)
    .map(s => `${s.color} ${s.position}%`)
    .join(', ');
  return `linear-gradient(${config.angle}deg, ${stops})`;
}

export function buildRadialGradient(config: GradientConfig): string {
  const shape = config.radialShape || 'circle';
  const stops = config.stops
    .sort((a, b) => a.position - b.position)
    .map(s => `${s.color} ${s.position}%`)
    .join(', ');
  return `radial-gradient(${shape} at center, ${stops})`;
}

export function buildConicGradient(config: GradientConfig): string {
  const stops = config.stops
    .sort((a, b) => a.position - b.position)
    .map(s => `${s.color} ${(s.position / 100) * 360}deg`)
    .join(', ');
  return `conic-gradient(from ${config.angle}deg, ${stops})`;
}

export function buildGradient(config: GradientConfig): string {
  switch (config.type) {
    case 'linear': return buildLinearGradient(config);
    case 'radial': return buildRadialGradient(config);
    case 'conic': return buildConicGradient(config);
  }
}

export function buildTailwindGradient(config: GradientConfig): string {
  if (config.type !== 'linear' || config.stops.length < 2) return '';
  const sorted = [...config.stops].sort((a, b) => a.position - b.position);
  const from = sorted[0].color;
  const to = sorted[sorted.length - 1].color;
  const via = sorted.length > 2 ? ` via-[${sorted[Math.floor(sorted.length / 2)].color}]` : '';
  return `bg-gradient-to-r from-[${from}]${via} to-[${to}]`;
}

export const PRESET_GRADIENTS: Array<{ name: string; config: GradientConfig }> = [
  { name: 'Sunset', config: { type: 'linear', angle: 135, stops: [{ id: '1', color: '#ff6b6b', position: 0 }, { id: '2', color: '#ffd93d', position: 100 }] } },
  { name: 'Ocean', config: { type: 'linear', angle: 135, stops: [{ id: '1', color: '#0f3460', position: 0 }, { id: '2', color: '#16213e', position: 50 }, { id: '3', color: '#0f3460', position: 100 }] } },
  { name: 'Forest', config: { type: 'linear', angle: 135, stops: [{ id: '1', color: '#134e5e', position: 0 }, { id: '2', color: '#71b280', position: 100 }] } },
  { name: 'Purple Rain', config: { type: 'linear', angle: 135, stops: [{ id: '1', color: '#7c3aed', position: 0 }, { id: '2', color: '#db2777', position: 100 }] } },
  { name: 'Peach', config: { type: 'linear', angle: 135, stops: [{ id: '1', color: '#ed8936', position: 0 }, { id: '2', color: '#fc8181', position: 100 }] } },
  { name: 'Midnight', config: { type: 'linear', angle: 135, stops: [{ id: '1', color: '#232526', position: 0 }, { id: '2', color: '#414345', position: 100 }] } },
  { name: 'Aurora', config: { type: 'linear', angle: 135, stops: [{ id: '1', color: '#00c9ff', position: 0 }, { id: '2', color: '#92fe9d', position: 100 }] } },
  { name: 'Rose Gold', config: { type: 'linear', angle: 135, stops: [{ id: '1', color: '#b76e79', position: 0 }, { id: '2', color: '#f7d4d9', position: 100 }] } },
  { name: 'Cyber', config: { type: 'linear', angle: 135, stops: [{ id: '1', color: '#00f260', position: 0 }, { id: '2', color: '#0575e6', position: 100 }] } },
  { name: 'Lava', config: { type: 'linear', angle: 135, stops: [{ id: '1', color: '#200122', position: 0 }, { id: '2', color: '#6f0000', position: 100 }] } },
];
