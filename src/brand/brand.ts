import { asset } from '../asset';
import type { Device } from '../store';

/**
 * Everything brand-specific in one place. Swap these values, the tokens in
 * theme.css, the logo in Logo.tsx and the images in public/images to rebrand.
 */
export const brand = {
  name: 'Meridian',
  product: 'Meridian Aero',
  edition: 'Founders Edition',
  appTitle: 'Private Client App',
  tagline: 'Private Client Experience',
  limitedTo: 250,
  serial: '042',
  /** Public product page, e.g. the configurator - opened from the asset screen. */
  productUrl: 'https://example.com/aero',
  /**
   * Devices the prototype shows, in the order of the switch; the first one opens
   * by default. Keep only what the customer will use: ['phone'] for a mobile app,
   * ['web'] for a website or portal, all three to compare form factors.
   */
  devices: ['phone', 'tablet', 'web'] as Device[],
  /** Address shown in the browser bar of the web view. */
  webHost: 'my.meridian-aero.example'
};

const img = (file: string) => asset(`images/${file}`);

/**
 * Image slots. The starter ships labelled placeholders - replace them with the
 * brand's official photography (press kit, media centre) before a pitch.
 * Never draw the product yourself.
 */
export const images = {
  hero: img('hero-portrait.svg'),
  front34: img('exterior-front34.svg'),
  front: img('exterior-front.svg'),
  side: img('exterior-side.svg'),
  rear: img('exterior-rear.svg'),
  detail: img('detail.svg'),
  interior: img('interior.svg'),
  lifestyle: img('lifestyle.svg')
};
