// lib/colors/shades.ts — Generate shade/tint scales for Tailwind
import { hexToHsl, hslToHex } from './conversions';
import type { ShadeScale } from '@/types';

const SHADE_LIGHTNESS: Record<string, number> = {
  50: 97,
  100: 94,
  200: 86,
  300: 74,
  400: 62,
  500: 50,
  600: 39,
  700: 30,
  800: 22,
  900: 15,
  950: 10,
};

/** Generate a full Tailwind 50–950 shade scale from any hex color */
export function generateShadeScale(hex: string): ShadeScale {
  const hsl = hexToHsl(hex);
  const scale: Partial<ShadeScale> = {};

  for (const [shade, lightness] of Object.entries(SHADE_LIGHTNESS)) {
    (scale as Record<string, string>)[shade] = hslToHex({
      h: hsl.h,
      s: Math.min(100, hsl.s + (lightness > 50 ? (lightness - 50) * 0.3 : 0)),
      l: lightness,
    });
  }

  return scale as ShadeScale;
}

/** Format shade scale as tailwind.config.js snippet */
export function shadeScaleToTailwindConfig(scale: ShadeScale, colorName: string): string {
  const entries = Object.entries(scale)
    .map(([shade, hex]) => `          ${shade}: '${hex}',`)
    .join('\n');
  return `// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        ${colorName}: {
${entries}
        },
      },
    },
  },
}`;
}

/** Format shade scale as CSS variables */
export function shadeScaleToCssVars(scale: ShadeScale, colorName: string): string {
  return Object.entries(scale)
    .map(([shade, hex]) => `--${colorName}-${shade}: ${hex};`)
    .join('\n');
}
