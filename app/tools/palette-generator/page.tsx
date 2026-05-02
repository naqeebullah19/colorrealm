import type { Metadata } from 'next';
import { PaletteGeneratorClient } from './PaletteGeneratorClient';

export const metadata: Metadata = {
  title: 'Color Palette Generator — Create Beautiful Palettes Free',
  description: 'Generate stunning color palettes instantly. Lock colors, explore harmonies, and copy hex codes with one click. Free online palette generator loved by designers.',
  keywords: ['color palette generator', 'random palette generator', 'palette maker', 'color harmony generator'],
};

export default function PaletteGeneratorPage() {
  return <PaletteGeneratorClient />;
}
