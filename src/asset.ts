/**
 * URL of a file in public/, e.g. asset('images/hero.jpg'). In the single-file
 * export (npm run export) the files are embedded and this returns a data URI.
 */
const embedded = (globalThis as { __PROTO_ASSETS__?: Record<string, string> }).__PROTO_ASSETS__;

export const asset = (path: string) => embedded?.[path] ?? `${import.meta.env.BASE_URL}${path}`;
