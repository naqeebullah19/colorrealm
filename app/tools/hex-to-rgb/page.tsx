import type { Metadata } from 'next';
import { HexToRgbClient } from './HexToRgbClient';

export const metadata: Metadata = {
  title: 'HEX to RGB Converter — Free Online Color Converter',
  description: 'Convert HEX color codes to RGB, RGBA, HSL, HSV and CMYK instantly. Free online hex to RGB converter with live color preview. Copy any format with one click.',
  keywords: ['hex to rgb', 'hex to rgb converter', 'convert hex to rgb online', 'hex color converter'],
  openGraph: {
    title: 'HEX to RGB Converter | ColorRealm',
    description: 'Convert HEX color codes to RGB instantly. Free tool.',
    url: 'https://colorrealm.io/tools/hex-to-rgb',
    type: 'website',
  },
};

export default function HexToRgbPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'HEX to RGB Converter',
    url: 'https://colorrealm.io/tools/hex-to-rgb',
    description: 'Convert HEX color codes to RGB, RGBA, HSL and CMYK instantly.',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Web Browser',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    provider: { '@type': 'Organization', name: 'ColorRealm' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HexToRgbClient />
    </>
  );
}
