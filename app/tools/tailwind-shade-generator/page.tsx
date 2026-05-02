import type { Metadata } from 'next';
import { TailwindShadeClient } from './TailwindShadeClient';

export const metadata: Metadata = {
  title: 'Tailwind CSS Shade Generator — Generate Custom Color Scales',
  description: 'Generate custom Tailwind CSS color scales from any base color. Get a complete 50–950 shade palette. Copy as tailwind.config.js. Free online tool.',
  keywords: ['tailwind color shade generator', 'tailwind custom colors', 'tailwind config', 'tailwind color scale'],
};

export default function TailwindShadePage() {
  return <TailwindShadeClient />;
}
