// lib/utils/validation.ts
export function isValidHex(hex: string): boolean {
  return /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hex);
}

export function isValidRgb(r: number, g: number, b: number): boolean {
  return [r, g, b].every(v => Number.isInteger(v) && v >= 0 && v <= 255);
}

export function isValidHsl(h: number, s: number, l: number): boolean {
  return h >= 0 && h <= 360 && s >= 0 && s <= 100 && l >= 0 && l <= 100;
}

export function normalizeHexInput(input: string): string {
  let hex = input.trim().replace('#', '');
  if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  return '#' + hex.toLowerCase();
}
