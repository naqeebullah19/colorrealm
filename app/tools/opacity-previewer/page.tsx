import type { Metadata } from 'next';
import { OpacityPreviewerClient } from './OpacityPreviewerClient';

export const metadata: Metadata = {
  title: 'CSS Opacity Previewer — Visualize Color Transparency Free',
  description: 'Preview any color at different opacity levels. Generate CSS rgba() and opacity values instantly. Free online opacity previewer for designers and developers.',
  keywords: ['css opacity tool', 'rgba color generator', 'color opacity preview', 'css transparency'],
};

export default function OpacityPreviewerPage() {
  return <OpacityPreviewerClient />;
}
