import type { Metadata } from 'next';
import { ColorPickerClient } from './ColorPickerClient';

export const metadata: Metadata = {
  title: 'Color Picker Online — Get HEX, RGB & HSL Codes Instantly',
  description: 'Free online color picker. Select any color visually and instantly get HEX, RGB, HSL, and CMYK codes. Copy with one click. No login required.',
  keywords: ['color picker online', 'color picker hex', 'pick color from screen', 'online color picker tool'],
};

export default function ColorPickerPage() {
  return <ColorPickerClient />;
}
