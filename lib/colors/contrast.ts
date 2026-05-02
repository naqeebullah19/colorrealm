// lib/colors/contrast.ts — WCAG 2.1 contrast ratio calculations
import { hexToRgb } from './conversions';
import type { RGBColor, WCAGResult } from '@/types';

/** Get relative luminance of an RGB color (WCAG formula) */
export function getRelativeLuminance(rgb: RGBColor): number {
  const toLinear = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const r = toLinear(rgb.r);
  const g = toLinear(rgb.g);
  const b = toLinear(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Get contrast ratio between two colors */
export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getRelativeLuminance(hexToRgb(hex1));
  const l2 = getRelativeLuminance(hexToRgb(hex2));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

/** Get full WCAG 2.1 result */
export function getWcagResult(foreground: string, background: string): WCAGResult {
  const ratio = getContrastRatio(foreground, background);
  return {
    ratio,
    aaLargeText: ratio >= 3,
    aaNormalText: ratio >= 4.5,
    aaaLargeText: ratio >= 4.5,
    aaaNormalText: ratio >= 7,
    uiComponents: ratio >= 3,
  };
}

/** Suggest accessible color by adjusting lightness */
export function suggestAccessibleColor(fgHex: string, bgHex: string): string {
  const { hexToHsl, hslToHex } = require('./conversions');
  const hsl = hexToHsl(fgHex);
  const bgLuminance = getRelativeLuminance(hexToRgb(bgHex));

  // Try dark version first
  for (let l = 0; l <= 100; l += 2) {
    const candidate = hslToHex({ ...hsl, l });
    if (getContrastRatio(candidate, bgHex) >= 4.5) return candidate;
  }
  return '#000000';
}
