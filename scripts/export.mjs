// Single-file export: turns the production build in dist/ into one HTML file
// that opens offline with a double click - for colleagues without Node, Git or
// access to the repository. Scripts and styles are inlined; images, fonts and
// icons are embedded as data URIs. Run it with `npm run export`.
//
//   node scripts/export.mjs [--dist dist] [--out export/<package name>.html]
//
// Images the app builds at runtime go through asset() in src/asset.ts, which
// reads the embedded files from window.__PROTO_ASSETS__.

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const MIME = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm'
};

/** Every file below a folder, as paths relative to it with forward slashes. */
export function walk(root, dir = root) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(root, full) : [relative(root, full).split(sep).join('/')];
  });
}

/** "./images/a.jpg", "/images/a.jpg", "../fonts/x.woff2" → the path inside dist. */
export const normalise = (ref) => ref.replace(/^(\.\.?\/)+|^\//g, '').replace(/[?#].*$/, '');

const dataUri = (file) => `data:${MIME[extname(file).toLowerCase()]};base64,${readFileSync(file).toString('base64')}`;

/**
 * Inline CSS, with its url() references to known files replaced by data URIs.
 * Relative references resolve against the stylesheet's folder (base), e.g. a
 * bundled "./font.woff2" in assets/index.css is assets/font.woff2.
 */
export function inlineCss(css, lookup, base = '') {
  return css.replace(/url\((['"]?)([^'")]+)\1\)/g, (all, q, ref) => {
    if (ref.startsWith('data:')) return all;
    const relativeToCss = ref.startsWith('/') ? null : posix.join(base, ref.replace(/[?#].*$/, ''));
    const uri = (relativeToCss && lookup(relativeToCss)) || lookup(normalise(ref));
    return uri ? `url(${q}${uri}${q})` : all;
  });
}

/** The single HTML file from the built index.html, its scripts and styles and the embedded files. */
export function buildHtml(html, { readAsset, embedded, lookup }) {
  const map = `<script>window.__PROTO_ASSETS__=${JSON.stringify(embedded)};</script>`;
  return (
    html
      // no service files offline: the manifest needs a server
      .replace(/\s*<link rel="manifest"[^>]*>/g, '')
      .replace(/(<link rel="(?:icon|apple-touch-icon)"[^>]*href=")([^"]+)(")/g, (all, a, ref, b) => {
        const uri = lookup(normalise(ref));
        return uri ? a + uri + b : all;
      })
      .replace(/\s*<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, ref) => {
        const path = normalise(ref);
        return `\n<style>${inlineCss(readAsset(path), lookup, posix.dirname(path))}</style>`;
      })
      .replace(/\s*<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, ref) => {
        const js = readAsset(normalise(ref)).replace(/<\/script/gi, '<\\/script');
        return `\n${map}\n<script type="module">${js}</script>`;
      })
  );
}

function main() {
  const args = Object.fromEntries(
    process.argv
      .slice(2)
      .reduce((pairs, a, i, all) => (a.startsWith('--') ? [...pairs, [a.slice(2), all[i + 1]]] : pairs), [])
  );
  const dist = resolve(args.dist ?? 'dist');
  if (!existsSync(join(dist, 'index.html'))) throw new Error(`No build in ${dist} - run npm run build first.`);
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  const out = resolve(args.out ?? join('export', `${pkg.name}.html`));

  const files = walk(dist).filter((f) => MIME[extname(f).toLowerCase()]);
  const uris = new Map();
  const lookup = (path) => {
    if (!files.includes(path)) return null;
    if (!uris.has(path)) uris.set(path, dataUri(join(dist, path)));
    return uris.get(path);
  };
  // files the app asks for at runtime (asset()); fonts arrive through the CSS
  const embedded = Object.fromEntries(
    files.filter((f) => !f.startsWith('assets/') && !/\.(woff2?|ttf)$/.test(f)).map((f) => [f, lookup(f)])
  );
  const html = buildHtml(readFileSync(join(dist, 'index.html'), 'utf8'), {
    readAsset: (path) => readFileSync(join(dist, path), 'utf8'),
    embedded,
    lookup
  });
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  const mb = (statSync(out).size / 1024 / 1024).toFixed(1);
  console.log(`export ${relative(process.cwd(), out)} (${mb} MB, ${Object.keys(embedded).length} embedded files)`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
