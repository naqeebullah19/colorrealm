import type { Metadata } from 'next';
import { HexToHslClient } from './HexToHslClient';

export const metadata: Metadata = {
  title: 'HEX to HSL Converter — Free Online Color Tool',
  description: 'Convert any HEX color code to HSL instantly. Free online hex to HSL converter with live preview, interactive sliders, and CSS hsl() output ready to copy.',
  keywords: ['hex to hsl converter', 'hex to hsl css', 'hsl color converter', 'hsl color format'],
};

export default function HexToHslPage() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: 'HEX to HSL Converter', url: 'https://colorrealm.io/tools/hex-to-hsl',
    description: 'Convert HEX to HSL with interactive sliders and CSS output.',
    applicationCategory: 'DesignApplication', operatingSystem: 'Web Browser',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    provider: { '@type': 'Organization', name: 'ColorRealm' },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HexToHslClient />
    </>
  );
}
