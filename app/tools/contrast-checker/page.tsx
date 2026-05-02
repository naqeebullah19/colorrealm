import type { Metadata } from 'next';
import { ContrastCheckerClient } from './ContrastCheckerClient';

export const metadata: Metadata = {
  title: 'Color Contrast Checker — WCAG AA & AAA Accessibility Tool',
  description: 'Check color contrast ratios for WCAG 2.1 AA and AAA compliance. Free online contrast checker for text, UI, and large text. Instantly know if your colors are accessible.',
  keywords: ['color contrast checker', 'wcag contrast checker', 'contrast ratio', 'accessibility'],
};

export default function ContrastCheckerPage() {
  return <ContrastCheckerClient />;
}
