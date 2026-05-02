import type { Metadata } from 'next';
import { TextColorPreviewClient } from './TextColorPreviewClient';

export const metadata: Metadata = {
  title: 'Text Color Preview — Test Font & Background Color Combinations',
  description: 'Preview text and background color combos before coding. Test font colors on any background, check WCAG readability, and copy CSS. Free online tool.',
  keywords: ['text color preview', 'font color preview', 'css text color tool', 'font color background preview'],
};

export default function TextColorPreviewPage() {
  return <TextColorPreviewClient />;
}
