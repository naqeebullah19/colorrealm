import type { Metadata } from 'next';
import { RgbToHslClient } from './RgbToHslClient';

export const metadata: Metadata = {
  title: 'RGB to HSL Converter — Free Online Color Converter',
  description: 'Convert RGB color values to HSL instantly. Free online RGB to HSL converter with formula explanation, live preview, and CSS output. Copy hsl() with one click.',
  keywords: ['rgb to hsl converter', 'rgb to hsl formula', 'rgb to hsl online'],
};

export default function RgbToHslPage() {
  return <RgbToHslClient />;
}
