import type { Metadata } from 'next';
import { ColorBlendClient } from './ColorBlendClient';

export const metadata: Metadata = {
  title: 'Color Blender — Mix Two Colors Online & Get HEX Midpoints',
  description: 'Blend any two colors together and see all the intermediate values. Free online color blender with HEX and RGB output for smooth gradient transitions.',
  keywords: ['color blender online', 'blend two colors', 'color mixer online', 'mix colors hex'],
};

export default function ColorBlendPage() {
  return <ColorBlendClient />;
}
