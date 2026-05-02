import type { Metadata } from 'next';
import { ColorBlindnessClient } from './ColorBlindnessClient';

export const metadata: Metadata = {
  title: 'Color Blindness Simulator — Test Designs for Accessibility Free',
  description: 'Upload an image and simulate how it appears to people with color blindness. Test deuteranopia, protanopia, tritanopia & achromatopsia. Free accessibility tool.',
  keywords: ['color blindness simulator', 'deuteranopia simulator', 'accessibility test', 'color vision deficiency'],
};

export default function ColorBlindnessPage() {
  return <ColorBlindnessClient />;
}
