// lib/colors/palettes.ts — Color harmony generators
import { hexToHsl, hslToHex } from './conversions';
import type { HSLColor } from '@/types';

function hslMod(hsl: HSLColor, hDelta = 0, sDelta = 0, lDelta = 0): string {
  return hslToHex({
    h: ((hsl.h + hDelta) % 360 + 360) % 360,
    s: Math.max(0, Math.min(100, hsl.s + sDelta)),
    l: Math.max(0, Math.min(100, hsl.l + lDelta)),
  });
}

export function generateComplementary(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [hex, hslMod(hsl, 180)];
}

export function generateAnalogous(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [
    hslMod(hsl, -40),
    hslMod(hsl, -20),
    hex,
    hslMod(hsl, 20),
    hslMod(hsl, 40),
  ];
}

export function generateTriadic(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [hex, hslMod(hsl, 120), hslMod(hsl, 240)];
}

export function generateSplitComplementary(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [hex, hslMod(hsl, 150), hslMod(hsl, 210)];
}

export function generateTetradic(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [hex, hslMod(hsl, 90), hslMod(hsl, 180), hslMod(hsl, 270)];
}

export function generateMonochromatic(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [
    hslMod(hsl, 0, 0, -40),
    hslMod(hsl, 0, 0, -20),
    hex,
    hslMod(hsl, 0, 0, 20),
    hslMod(hsl, 0, 0, 40),
  ];
}

export function generateHarmony(hex: string, type: string): string[] {
  switch (type) {
    case 'complementary': return generateComplementary(hex);
    case 'analogous': return generateAnalogous(hex);
    case 'triadic': return generateTriadic(hex);
    case 'split-complementary': return generateSplitComplementary(hex);
    case 'tetradic': return generateTetradic(hex);
    case 'monochromatic': return generateMonochromatic(hex);
    default: return generateAnalogous(hex);
  }
}
