import { brand } from './brand';

/**
 * Placeholder logo for the fictitious Meridian brand. Replace it with the
 * customer's official logo - as an inline SVG built to the brand's own
 * geometry, or the SVG file from their design system - never an approximation.
 */
export function Logo({ width = 64, wordmark = false }: { width?: number; wordmark?: boolean }) {
  return (
    <span className="logo" role="img" aria-label={brand.name}>
      <svg width={width} viewBox="0 0 120 40" fill="none" stroke="currentColor" strokeWidth="3">
        <path d="M4 34 L22 6 L40 34" />
        <path d="M30 34 L48 6 L66 34" opacity="0.6" />
        <path d="M74 20 H116" />
      </svg>
      {wordmark && <span className="logo-word">{brand.name}</span>}
    </span>
  );
}
