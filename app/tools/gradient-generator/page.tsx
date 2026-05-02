import type { Metadata } from 'next';
import { GradientGeneratorClient } from './GradientGeneratorClient';

export const metadata: Metadata = {
  title: 'CSS Gradient Generator — Free Linear & Radial Gradient Builder',
  description: 'Create beautiful CSS gradients online for free. Generate linear, radial and conic gradients visually — copy the CSS code instantly. No login, works in all browsers.',
  keywords: ['css gradient generator', 'gradient maker online', 'linear gradient css', 'radial gradient generator'],
};

export default function GradientGeneratorPage() {
  return <GradientGeneratorClient />;
}
