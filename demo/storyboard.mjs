// storyboard.mjs - a pitch walkthrough of the prototype (16:9, 1920 x 1080), recorded
// with the Demo Designer's demo-kit from the running prototype: the desktop stage with
// the device on the left and the Salesforce data panel on the right. Every scene starts
// from a deep link with a fresh load, so each one can be re-recorded on its own.
// Rebranded prototypes change the labels, the captions and the card data below.
//
//   node storyboard.mjs                  all scenes, then render
//   node storyboard.mjs advisor          one scene again, the others from out/
//   node storyboard.mjs --from advisor   a scene and everything after it
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import {
  launch,
  stage,
  ready,
  captureScene,
  captureCard,
  render,
  contactSheet,
  smoothness,
  readable
} from './demo-kit.mjs';

const URL = process.env.DEMO_URL ?? 'http://localhost:5173/';
const from = process.argv[2] === '--from' ? process.argv[3] : null;
const only = from ? null : process.argv[2];

// cards and overlay in the prototype's theme tokens (src/brand/theme.css)
const brand = {
  bg: '#050506',
  surface: 'rgba(20, 20, 22, 0.9)',
  text: '#f3f2ef',
  muted: '#9a9a9f',
  accent: ['#a8834c', '#c9a46a', '#e2c48f']
};
const theme = {
  captionBg: 'rgba(10, 10, 11, 0.9)',
  captionText: '#f3f2ef',
  captionBorder: 'rgba(201, 164, 106, 0.45)',
  accent: '#c9a46a',
  ripple: 'rgba(226, 196, 143, 0.55)',
  focus: '#e2c48f',
  captionPosition: 'top' // the bottom of the phone holds the tab bar
};

const browser = await launch();
const cards = await stage(browser, { width: 1600, height: 900, scale: 1.2, cursor: false });
const app = await stage(browser, { width: 1600, height: 900, scale: 1.2, theme });

/**
 * Opens a deep link before the scene starts - nobody watches a page load. The query
 * string forces a fresh load: the prototype does not write in-app navigation back to
 * the hash, so a goto to the same #view would keep the previous scene's state.
 */
async function open(hash, device) {
  const query = new URLSearchParams({ take: String(Date.now()), ...(device ? { device } : {}) });
  await app.page.goto(`${URL}?${query}#${hash}`);
  await ready(app, app.page.locator('.device'), { settle: 900 });
  await app.page.mouse.move(app.mouse.x, app.mouse.y);
}

// texts appear twice - in the device and as JSON in the panel - so scope to the device
const inDevice = (text) => app.page.locator('.device').getByText(text);
const tab = (name) => app.page.locator('.tabbar').getByRole('button', { name, exact: true });
// a block of the data panel by its exact title - field names in the JSON would match too
const panel = (label) =>
  app.page
    .locator('.insp-block')
    .filter({ has: app.page.locator('.insp-head strong').getByText(label, { exact: true }) });

const takes = {
  intro: () =>
    captureCard(cards, 'intro', {
      scene: 'intro',
      seconds: 8,
      chapter: 'Intro',
      data: {
        brand,
        logo: 'logo.svg',
        eyebrow: 'Private Client Experience',
        title: 'Meridian Aero<br><em>Private Client App</em>',
        subtitle: 'A clickable prototype on Salesforce-shaped data',
        chips: ['My Aero', 'Guides', 'Advisor']
      }
    }),

  onboarding: async () => {
    await open('');
    return captureScene(
      app,
      'onboarding',
      async (d) => {
        await d.caption('Access by invitation from the personal advisor', { badge: '1/5' });
        await d.moveTo(700, 700, 1200);
        await d.focus(d.page.locator('.invite-body'));
        await d.hold(2600);
        await d.unfocus();
        await d.click(d.page.getByRole('button', { name: 'Accept invitation' }));
        await d.caption('No password: a one-time code and Face ID', { badge: '1/5' });
        await inDevice('Code confirmed').waitFor();
        await d.hold(900);
        await d.click(d.page.getByRole('button', { name: 'Turn on Face ID' }));
        await d.hold(2600);
        await d.click(d.page.getByRole('button', { name: 'Get started' }));
        await d.hold(600);
      },
      { chapter: 'Invitation and identity' }
    );
  },

  journey: async () => {
    await open('home');
    return captureScene(
      app,
      'journey',
      async (d) => {
        await d.caption('Every step until the handover', { badge: '2/5' });
        await d.moveTo(700, 420, 900);
        await d.scrollToElement(d.page.locator('.journey-card'), { offset: 16, ms: 1400 });
        await d.focus(d.page.locator('.journey-card'));
        await d.hold(2400);
        await d.unfocus();
        await d.caption('Milestones from Salesforce, read live in the panel', { badge: '2/5' });
        await d.focus(panel('Journey'));
        await d.hold(3000);
        await d.unfocus();
      },
      { chapter: 'Journey' }
    );
  },

  asset: async () => {
    await open('home');
    return captureScene(
      app,
      'asset',
      async (d) => {
        await d.click(tab('My Aero'));
        await d.caption('The customer’s own product and configuration', { badge: '3/5' });
        await d.hold(1200);
        await d.click(d.page.getByRole('button', { name: 'Side', exact: true }));
        await d.hold(1300);
        await d.click(d.page.getByRole('button', { name: 'Rear', exact: true }));
        await d.hold(1300);
        await d.scrollToElement(d.page.locator('.device .card.list').first(), { offset: 20, ms: 1500 });
        await d.focus(d.page.locator('.device .card.list').first());
        await d.hold(2200);
        await d.unfocus();
        await d.caption('Technical data at a glance', { badge: '3/5' });
        await d.click(d.page.getByRole('tab', { name: 'Specs', exact: true }));
        await d.hold(700);
        await d.focus(d.page.locator('.device .stats'));
        await d.hold(2200);
        await d.unfocus();
        await d.caption('Behind it: the Asset and its Product2', { badge: '3/5' });
        await d.focus(d.page.locator('.inspector .insp-block').first());
        await d.hold(3200);
        await d.unfocus();
      },
      { chapter: 'Product and specs' }
    );
  },

  guides: async () => {
    await open('home');
    return captureScene(
      app,
      'guides',
      async (d) => {
        await d.click(tab('Guides'));
        await d.caption('The owner’s manual as Knowledge articles', { badge: '4/5' });
        await d.hold(1000);
        await d.type('charg', { target: d.page.locator('.search input'), delay: 110 });
        await d.hold(900);
        await d.click(d.page.getByRole('button', { name: /Charging the battery/ }));
        await d.hold(1400);
        await d.caption('Found by search, opened from the chat by deep link', { badge: '4/5' });
        await d.scrollToElement(d.page.locator('.device .card.ask'), { offset: 120, ms: 1800 });
        await d.hold(2400);
      },
      { chapter: 'Guides' }
    );
  },

  advisor: async () => {
    await open('home');
    return captureScene(
      app,
      'advisor',
      async (d) => {
        await d.click(tab('Advisor'));
        await d.caption('A personal advisor, one tap away', { badge: '5/5' });
        await d.hold(1800);
        await d.click(d.page.getByRole('button', { name: /Book an appointment/ }));
        await d.hold(800);
        await d.click(d.page.getByRole('button', { name: /Driver training/ }));
        await d.hold(600);
        await d.click(d.page.getByRole('button', { name: 'Send to Jordan' }));
        await d.caption('The request reaches the advisor as a Case', { badge: '5/5' });
        await inDevice(/is with me/).waitFor({ timeout: 10000 });
        await d.hold(1800);
        await d.caption('Questions answered personally in the chat', { badge: '5/5' });
        await d.type('How do I charge at home?', { target: d.page.locator('.composer input'), delay: 55 });
        await d.press('Enter');
        await inDevice(/90 minutes/).waitFor({ timeout: 10000 });
        await d.hold(2600);
        await d.click(d.page.getByRole('button', { name: 'Back' }));
        // below the tab bar inside the app's own scroller - click() (demo-kit 0.6+) scrolls it free
        await d.click(d.page.getByRole('button', { name: /My requests/ }));
        await d.caption('The status of the request in real time', { badge: '5/5' });
        await d.hold(800);
        await d.focus(d.page.locator('.device .card.case').first());
        await d.hold(2200);
        await d.focus(panel('Requests'));
        await d.hold(2600);
        await d.unfocus();
      },
      { chapter: 'Advisor and requests' }
    );
  },

  devices: async () => {
    await open('home');
    return captureScene(
      app,
      'devices',
      async (d) => {
        await d.caption(null); // the switch sits under the top caption band
        await d.click(d.page.getByRole('tab', { name: /Tablet/ }));
        await d.moveTo(760, 560, 900); // off the caption, which sits over the switch
        await d.caption('The same app on a tablet - with a layout of its own');
        await d.hold(2400);
        await d.click(d.page.locator('.sidebar').getByRole('button', { name: /^Advisor/ }));
        await d.hold(2200);
        await d.caption(null);
        await d.click(d.page.getByRole('tab', { name: /Web/ }));
        await d.moveTo(760, 560, 900);
        await d.caption('And as a web app in the browser');
        await d.hold(2400);
        await d.click(d.page.locator('.webnav').getByRole('button', { name: 'Guides', exact: true }));
        await d.hold(2600);
      },
      { chapter: 'Phone, tablet and web' }
    );
  },

  outro: () =>
    captureCard(cards, 'outro', {
      scene: 'outro',
      seconds: 8,
      chapter: 'Outlook',
      data: {
        brand,
        eyebrow: 'Prototype · mock data',
        title: 'From prototype to an <em>app on Salesforce</em>',
        stats: [
          { value: '4', label: 'Sections' },
          { value: '3', label: 'Devices' },
          { value: '1', label: 'Data model' }
        ],
        cta: 'Experience Cloud · Knowledge · Enhanced Messaging · Service Cloud',
        meta: 'Fictitious brand, people and data'
      }
    })
};

const names = Object.keys(takes);
const scenes = [];
for (const [name, take] of Object.entries(takes)) {
  const keep = only ? name !== only : from ? names.indexOf(name) < names.indexOf(from) : false;
  if (keep && existsSync(`out/${name}.json`)) {
    scenes.push(JSON.parse(readFileSync(`out/${name}.json`, 'utf8')));
    continue;
  }
  let scene = await take();
  if (scene.cues?.length) scene = await readable(scene, { min: 3.5 });
  writeFileSync(`out/${name}.json`, JSON.stringify(scene));
  scenes.push(scene);
}
await browser.close();

// each version next to the last one, never over it - VERSION=v2 node storyboard.mjs
const version = process.env.VERSION ?? 'v1';
mkdirSync(`out/${version}`, { recursive: true });
const video = await render(scenes, `out/${version}/walkthrough.mp4`);
// scene starts in the joined video - the talk track's time marks come from here
writeFileSync(`out/${version}/timeline.json`, JSON.stringify(video.timeline, null, 2));
console.log(`${video.file} · ${video.duration.toFixed(1)} s`);
console.log(video.chapters.join('\n'));
await contactSheet(video.file, `out/${version}/sheet.png`, { duration: video.duration, every: 4 });
console.log(await smoothness(video.file));
