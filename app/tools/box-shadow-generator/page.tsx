import type { Metadata } from 'next';
import { BoxShadowClient } from './BoxShadowClient';

export const metadata: Metadata = {
  title: 'CSS Box Shadow Generator — Free Online Shadow Builder',
  description: 'Create CSS box shadows visually. Adjust offset, blur, spread and color with live preview. Copy the box-shadow CSS code instantly. Free online box shadow generator.',
  keywords: ['css box shadow generator', 'box shadow maker', 'drop shadow css', 'box shadow builder'],
};

export default function BoxShadowPage() {
  return <BoxShadowClient />;
}
