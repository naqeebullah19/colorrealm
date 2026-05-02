// lib/colors/blend.ts — Color interpolation / blending
import { hexToRgb, rgbToHex } from './conversions';

/** Blend two hex colors at a given ratio (0=color1, 1=color2) */
export function blendTwo(hex1: string, hex2: string, ratio: number): string {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  return rgbToHex({
    r: Math.round(c1.r + (c2.r - c1.r) * ratio),
    g: Math.round(c1.g + (c2.g - c1.g) * ratio),
    b: Math.round(c1.b + (c2.b - c1.b) * ratio),
  });
}

/** Generate an array of colors blended between two colors */
export function blendColors(hex1: string, hex2: string, steps: number): string[] {
  if (steps < 2) return [hex1, hex2];
  return Array.from({ length: steps }, (_, i) => blendTwo(hex1, hex2, i / (steps - 1)));
}

/** Describe the result of blending two colors in plain English */
export function describeBlend(hex1: string, hex2: string): string {
  const mid = blendTwo(hex1, hex2, 0.5);
  return `Blending ${hex1} and ${hex2} produces ${mid} at the midpoint.`;
}
