import type { Metadata } from 'next';
import { RandomColorClient } from './RandomColorClient';

export const metadata: Metadata = {
  title: 'Random Color Generator — Generate Random HEX Colors Free',
  description: 'Generate random colors instantly with one click. Get random HEX, RGB, and HSL codes. Filter by mood: warm, cool, pastel or dark. Free random color generator.',
  keywords: ['random color generator', 'random hex color', 'generate random color', 'random color palette'],
};

export default function RandomColorPage() {
  return <RandomColorClient />;
}
