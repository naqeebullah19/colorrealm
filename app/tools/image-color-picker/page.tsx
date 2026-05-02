import type { Metadata } from 'next';
import { ImageColorPickerClient } from './ImageColorPickerClient';

export const metadata: Metadata = {
  title: 'Color Picker from Image — Pick Any Color from a Photo Free',
  description: 'Upload any image and pick colors from it. Hover to preview, click to copy HEX, RGB, or HSL. Free online image color picker — no software needed.',
  keywords: ['color picker from image', 'pick color from image', 'image eyedropper', 'eyedropper tool online'],
};

export default function ImageColorPickerPage() {
  return <ImageColorPickerClient />;
}
