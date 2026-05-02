import type { Metadata } from 'next';
import { ColorSchemeClient } from './ColorSchemeClient';

export const metadata: Metadata = {
  title: 'Color Scheme Generator — Free Color Combination Maker',
  description: 'Generate harmonious color schemes from any base color. Create complementary, analogous, triadic, and split-complementary combinations. Free and instant.',
  keywords: ['color scheme generator', 'color combination generator', 'color theme', 'design system colors'],
};

export default function ColorSchemePage() {
  return <ColorSchemeClient />;
}
