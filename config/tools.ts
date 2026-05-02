// config/tools.ts — SINGLE SOURCE OF TRUTH. Adding a new tool = add ONE object below.

export interface Tool {
  id: string;
  name: string;
  description: string;
  slug: string;
  category: 'converter' | 'generator' | 'analyzer' | 'simulator';
  badge?: 'new' | 'popular';
  color: string;
  keywords: string[];
}

export const TOOLS: Tool[] = [
  // ── GENERATORS ──────────────────────────────────────────────────────────
  {
    id: 'color-picker',
    name: 'Color Picker',
    description: 'Pick any color visually. Get HEX, RGB, HSL & CMYK codes instantly.',
    slug: 'color-picker',
    category: 'generator',
    badge: 'popular',
    color: 'bg-violet-500',
    keywords: ['color picker online', 'color picker hex', 'pick color from screen'],
  },
  {
    id: 'palette-generator',
    name: 'Palette Generator',
    description: 'Generate complementary, analogous & triadic color palettes.',
    slug: 'palette-generator',
    category: 'generator',
    badge: 'popular',
    color: 'bg-pink-500',
    keywords: ['color palette generator', 'random palette generator', 'palette maker'],
  },
  {
    id: 'gradient-generator',
    name: 'Gradient Generator',
    description: 'Build CSS linear, radial & conic gradients visually.',
    slug: 'gradient-generator',
    category: 'generator',
    color: 'bg-blue-500',
    keywords: ['css gradient generator', 'gradient maker online', 'linear gradient css'],
  },
  {
    id: 'color-scheme-generator',
    name: 'Color Scheme Generator',
    description: 'Generate full design-system color schemes from one seed color.',
    slug: 'color-scheme-generator',
    category: 'generator',
    color: 'bg-fuchsia-500',
    keywords: ['color scheme generator', 'color combination generator', 'color theme'],
  },
  {
    id: 'box-shadow-generator',
    name: 'Box Shadow Generator',
    description: 'Build CSS box shadows visually with live preview.',
    slug: 'box-shadow-generator',
    category: 'generator',
    color: 'bg-slate-500',
    keywords: ['css box shadow generator', 'box shadow maker', 'drop shadow css'],
  },
  {
    id: 'color-blend',
    name: 'Color Blender',
    description: 'Blend two colors and explore all HEX midpoints.',
    slug: 'color-blend',
    category: 'generator',
    color: 'bg-amber-500',
    keywords: ['color blender online', 'blend two colors', 'color mixer online'],
  },
  {
    id: 'random-color-generator',
    name: 'Random Color Generator',
    description: 'Generate random HEX, RGB, HSL colors — filter by mood.',
    slug: 'random-color-generator',
    category: 'generator',
    color: 'bg-green-500',
    keywords: ['random color generator', 'random hex color', 'generate random color'],
  },
  {
    id: 'tailwind-shade-generator',
    name: 'Tailwind Shade Generator',
    description: 'Generate custom Tailwind CSS color scales from any base color.',
    slug: 'tailwind-shade-generator',
    category: 'generator',
    badge: 'new',
    color: 'bg-sky-500',
    keywords: ['tailwind color shade generator', 'tailwind custom colors', 'tailwind config'],
  },
  // ── CONVERTERS ──────────────────────────────────────────────────────────
  {
    id: 'hex-to-rgb',
    name: 'Hex to RGB',
    description: 'Convert HEX to RGB, HSL, HSV, CMYK & oklch instantly.',
    slug: 'hex-to-rgb',
    category: 'converter',
    color: 'bg-emerald-500',
    keywords: ['hex to rgb', 'hex to rgb converter', 'convert hex to rgb online'],
  },
  {
    id: 'hex-to-hsl',
    name: 'Hex to HSL',
    description: 'Convert HEX to HSL with live sliders and CSS hsl() output.',
    slug: 'hex-to-hsl',
    category: 'converter',
    color: 'bg-teal-500',
    keywords: ['hex to hsl converter', 'hex to hsl css', 'hsl color converter'],
  },
  {
    id: 'rgb-to-hsl',
    name: 'RGB to HSL',
    description: 'Convert RGB values to HSL with formula and CSS output.',
    slug: 'rgb-to-hsl',
    category: 'converter',
    color: 'bg-cyan-600',
    keywords: ['rgb to hsl converter', 'rgb to hsl formula', 'rgb to hsl online'],
  },
  {
    id: 'opacity-previewer',
    name: 'Opacity Previewer',
    description: 'Preview color transparency and generate CSS rgba() values.',
    slug: 'opacity-previewer',
    category: 'converter',
    color: 'bg-indigo-500',
    keywords: ['css opacity tool', 'rgba color generator', 'color opacity preview'],
  },
  // ── ANALYZERS ───────────────────────────────────────────────────────────
  {
    id: 'contrast-checker',
    name: 'Contrast Checker',
    description: 'Check WCAG AA & AAA contrast ratios for accessibility.',
    slug: 'contrast-checker',
    category: 'analyzer',
    color: 'bg-orange-500',
    keywords: ['color contrast checker', 'wcag contrast checker', 'contrast ratio'],
  },
  {
    id: 'color-palette-extractor',
    name: 'Palette Extractor',
    description: 'Extract dominant colors from any uploaded image.',
    slug: 'color-palette-extractor',
    category: 'analyzer',
    badge: 'new',
    color: 'bg-rose-500',
    keywords: ['color palette from image', 'extract colors from image', 'color extractor'],
  },
  {
    id: 'image-color-picker',
    name: 'Image Color Picker',
    description: 'Upload an image and click any pixel to get its color code.',
    slug: 'image-color-picker',
    category: 'analyzer',
    color: 'bg-purple-500',
    keywords: ['color picker from image', 'pick color from image', 'image eyedropper'],
  },
  {
    id: 'text-color-preview',
    name: 'Text Color Preview',
    description: 'Preview font and background color combos before you code.',
    slug: 'text-color-preview',
    category: 'analyzer',
    color: 'bg-yellow-600',
    keywords: ['text color preview', 'font color preview', 'css text color tool'],
  },
  // ── SIMULATORS ──────────────────────────────────────────────────────────
  {
    id: 'color-blindness-simulator',
    name: 'Color Blindness Simulator',
    description: 'Simulate how designs look with different color vision types.',
    slug: 'color-blindness-simulator',
    category: 'simulator',
    color: 'bg-red-500',
    keywords: ['color blindness simulator', 'deuteranopia simulator', 'accessibility test'],
  },
];

export const TOOL_CATEGORIES = ['all', 'converter', 'generator', 'analyzer', 'simulator'] as const;
export type ToolCategory = typeof TOOL_CATEGORIES[number];
