// types/index.ts — All TypeScript interfaces for ColorRealm

export interface RGBColor {
  r: number; // 0–255
  g: number;
  b: number;
}

export interface RGBAColor extends RGBColor {
  a: number; // 0–1
}

export interface HSLColor {
  h: number; // 0–360
  s: number; // 0–100
  l: number; // 0–100
}

export interface HSVColor {
  h: number; // 0–360
  s: number; // 0–100
  v: number; // 0–100
}

export interface CMYKColor {
  c: number; // 0–100
  m: number;
  y: number;
  k: number;
}

export interface OKLCHColor {
  l: number;
  c: number;
  h: number;
}

export interface ColorFormats {
  hex: string;
  rgb: RGBColor;
  rgba: RGBAColor;
  hsl: HSLColor;
  hsv: HSVColor;
  cmyk: CMYKColor;
  oklch: OKLCHColor;
}

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'hsv' | 'cmyk' | 'oklch';

export interface WCAGResult {
  ratio: number;
  aaLargeText: boolean;   // 3:1
  aaNormalText: boolean;  // 4.5:1
  aaaLargeText: boolean;  // 4.5:1
  aaaNormalText: boolean; // 7:1
  uiComponents: boolean;  // 3:1
}

export interface ColorStop {
  id: string;
  color: string; // hex
  position: number; // 0–100
}

export interface GradientConfig {
  type: 'linear' | 'radial' | 'conic';
  angle: number;
  stops: ColorStop[];
  radialShape?: 'circle' | 'ellipse';
}

export interface BoxShadowLayer {
  id: string;
  xOffset: number;
  yOffset: number;
  blurRadius: number;
  spreadRadius: number;
  color: string;
  opacity: number;
  inset: boolean;
}

export interface PaletteColor {
  hex: string;
  locked: boolean;
}

export type HarmonyType =
  | 'complementary'
  | 'analogous'
  | 'triadic'
  | 'split-complementary'
  | 'tetradic'
  | 'monochromatic';

export type ColorBlindnessType =
  | 'normal'
  | 'deuteranopia'
  | 'protanopia'
  | 'tritanopia'
  | 'achromatopsia';

export interface NamedColor {
  name: string;
  hex: string;
}

export interface ExtractedColor {
  hex: string;
  rgb: RGBColor;
  percentage: number;
}

export interface ShadeScale {
  [key: string]: string;
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
}
