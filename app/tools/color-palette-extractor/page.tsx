import type { Metadata } from 'next';
import { PaletteExtractorClient } from './PaletteExtractorClient';

export const metadata: Metadata = {
  title: 'Color Palette Extractor — Extract Colors from Any Image Free',
  description: 'Upload any image and instantly extract its dominant color palette. Get hex codes for the top 8 colors in your photo. Free online color palette extractor.',
  keywords: ['color palette from image', 'extract colors from image', 'color extractor', 'dominant colors image'],
};

export default function PaletteExtractorPage() {
  return <PaletteExtractorClient />;
}
