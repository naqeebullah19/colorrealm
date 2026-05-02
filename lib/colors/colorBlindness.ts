// lib/colors/colorBlindness.ts — Color vision deficiency simulation matrices
import type { ColorBlindnessType } from '@/types';

// LMS-based color blindness simulation matrices
const matrices: Record<Exclude<ColorBlindnessType, 'normal'>, number[]> = {
  deuteranopia: [
    0.29031, 0.70969, 0,
    0.29031, 0.70969, 0,
    -0.02197, 0.02197, 1,
  ],
  protanopia: [
    0.10889, 0.89111, 0,
    0.10889, 0.89111, 0,
    0.00447, -0.00447, 1,
  ],
  tritanopia: [
    1, 0.15236, -0.15236,
    0, 0.86717, 0.13283,
    0, 0.86717, 0.13283,
  ],
  achromatopsia: [
    0.299, 0.587, 0.114,
    0.299, 0.587, 0.114,
    0.299, 0.587, 0.114,
  ],
};

/** Apply color blindness matrix to a single RGB pixel */
export function applyColorBlindnessToPixel(
  r: number, g: number, b: number,
  type: Exclude<ColorBlindnessType, 'normal'>
): [number, number, number] {
  const m = matrices[type];
  return [
    Math.round(Math.max(0, Math.min(255, m[0] * r + m[1] * g + m[2] * b))),
    Math.round(Math.max(0, Math.min(255, m[3] * r + m[4] * g + m[5] * b))),
    Math.round(Math.max(0, Math.min(255, m[6] * r + m[7] * g + m[8] * b))),
  ];
}

/** Apply simulation to full ImageData */
export function applyColorBlindness(imageData: ImageData, type: ColorBlindnessType): ImageData {
  if (type === 'normal') return imageData;
  const data = new Uint8ClampedArray(imageData.data);
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = applyColorBlindnessToPixel(data[i], data[i + 1], data[i + 2], type);
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
  return new ImageData(data, imageData.width, imageData.height);
}
