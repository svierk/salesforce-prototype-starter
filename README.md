# 🛩️ Salesforce Prototype Starter

A starter for **clickable web and mobile app prototypes on Salesforce-shaped data** - for pitches, bids and customer workshops. It runs in any browser, needs no org and no backend, shows the same app on a **phone, a tablet and in a browser window**, and shows on the desktop which Salesforce records and queries sit behind each screen.

![Salesforce Prototype Starter: invitation, home, asset, guides and advisor chat](docs/preview.jpg)

**[Open the live demo](https://svierk.github.io/salesforce-prototype-starter/)** - switch between phone, tablet and web in the header; on a phone it runs full screen and can be added to the home screen.

The sample is a private client app for a fictitious limited-edition car, the _Meridian Aero_: invitation-only access, the customer's asset with configuration and technical data, guides as Knowledge articles, and a personal advisor with chat, appointments and requests. Rebrand it, rename it, or keep only the shell - the [🛩️ Prototype Pilot](https://github.com/svierk/salesforce-skills/tree/main/plugins/prototype-pilot) skill builds customer prototypes from it.

## What you get

| Part                      | What it does                                                                                                                                                                |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **App shell**             | Phone frame with status bar on the desktop, full screen on a real phone or tablet, tab bar, screen transitions, toasts, bottom sheets, a lightbox, PWA manifest             |
| **Phone, tablet, web**    | A device switch in the header (`?device=tablet`, `?device=web`): tablet with a sidebar, web in a browser window with a top navigation - each with its own layout            |
| **Salesforce data panel** | Beside the phone: the records, the object or API and the SOQL behind the current screen - the story of how the real app would work                                          |
| **Presenter tab**         | Jump to any screen, reset the demo                                                                                                                                          |
| **Deep links**            | `#home`, `#asset/specs`, `#asset/gallery`, `#guides/ka0Pr002`, `#advisor/chat`, `#advisor/requests`, `#verify` - for presenters, slides, screenshot scripts and demo videos |
| **Single-file export**    | `npm run export` writes one HTML file with everything embedded - colleagues open it offline with a double click                                                             |
| **Live behaviour**        | Scripted advisor replies by keyword, a typing indicator, requests that walk a Case lifecycle (New → In progress central → local), searchable guides                         |
| **Brand in one place**    | Colour tokens and font in `src/brand/theme.css`, names and image slots in `src/brand/brand.ts`, the logo in `src/brand/Logo.tsx`                                            |

## Run

```bash
npm install
npm run dev      # http://localhost:5173 - also reachable from a phone in the same network
npm run build    # static build in dist/, deployable to any web host
npm run export   # one self-contained HTML file in export/ to share
```

## Phone, tablet and web

![The same prototype on a tablet](docs/preview-tablet.jpg)

![The same prototype as a web app in a browser window](docs/preview-web.jpg)

`devices` in [src/brand/brand.ts](src/brand/brand.ts) lists what the prototype shows, in the order of the switch; the first one opens by default. Keep `['phone']` for a mobile app, `['web']` for a website or portal, or all three to show one solution across form factors - with one device the switch disappears.

| Device | Frame                                       | Navigation                              | Layout                                                                                         |
| ------ | ------------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Phone  | iPhone, 393 × 852                           | Tab bar                                 | One column, bottom sheets, accordions                                                          |
| Tablet | iPad Pro 11" in landscape, 1194 × 834       | Sidebar with contact and profile        | Two columns, list and detail side by side (guides, advisor with the chat always open), dialogs |
| Web    | Browser window with address bar, 1280 × 820 | Top navigation with contact and profile | As the tablet, centred at 1180 px; passkey instead of Face ID                                  |

The tablet and web layouts share the class `wide` in [src/styles.css](src/styles.css); a screen asks for the device with `useStore().device`. A real phone always gets the phone layout, a real tablet the app full screen without a frame.

## Share it

| With                                | How                                                                                                                                                                                                                          |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Colleagues who present it           | `npm run export` → `export/<name>.html`, one file with scripts, styles, images and fonts embedded. Send it by chat, mail or a team site; it opens offline in any desktop browser, with the device switch and the data panel. |
| Colleagues who change it            | Access to the repository, then `npm install && npm run dev`.                                                                                                                                                                 |
| A phone or tablet in hand           | `npm run dev` in the same network, or a host: the exported file does not run on phones, which open local HTML files without scripts.                                                                                         |
| Everyone, for neutral material only | GitHub Pages, as this repository does. A prototype in a customer's brand stays private.                                                                                                                                      |

## Record a demo video

[demo/](demo/README.md) holds a storyboard for the [🎬 Demo Designer](https://github.com/svierk/salesforce-skills/tree/main/plugins/demo-designer): a 16:9 pitch walkthrough with captions, cards, subtitles and chapter marks along the main click path, ending with the device switch. Deep links, `?device=` and the scripted data make every take repeatable.

Images the app builds at runtime go through `asset()` in [src/asset.ts](src/asset.ts), so the export can embed them - use it for every new file in `public/`.

## Make it yours

1. **Brand.** Set names in [src/brand/brand.ts](src/brand/brand.ts), colours and the font in [src/brand/theme.css](src/brand/theme.css), and replace the placeholder logo in [src/brand/Logo.tsx](src/brand/Logo.tsx) with the official one.
2. **Images.** `public/images/` holds labelled placeholders (`npm run placeholders` writes them). Replace each with the brand's official photography from its press kit or media centre - never a drawing of the product - and name the copyright holder in the gallery. Check the usage terms of press images before showing the prototype outside the customer.
3. **Data.** [src/data/records.ts](src/data/records.ts) holds the records in Salesforce shape, [src/data/knowledge.ts](src/data/knowledge.ts) the guides. Use real product facts and mark estimates.
4. **The data panel.** [src/data/inspector.ts](src/data/inspector.ts) maps each screen to its records, object and query. Name only objects and APIs the real solution would use.
5. **Screens.** `src/screens/` - change, add or drop screens; register new ones in [src/App.tsx](src/App.tsx) and [src/store.tsx](src/store.tsx) (view type and deep link).

## Structure

```
src/
  brand/        brand.ts (names, image slots) · theme.css (tokens, font) · Logo.tsx
  data/         records.ts · knowledge.ts · inspector.ts (screen → records, object, SOQL)
  components/   Icons, Ui (avatar, top bar, segmented control), Inspector (data panel)
  screens/      Onboarding · Home · Asset · Guides · Advisor · Profile
  asset.ts      URLs of files in public/ - embedded in the export
  store.tsx     device, navigation, deep links, chat script, request lifecycle
  App.tsx       desktop header bar with the device switch, device frames, panel
scripts/        placeholders.mjs · export.mjs (single-file export)
checks/         flow.json - the main click path for the Prototype Pilot's check script
demo/           storyboard.mjs - a demo video with the Demo Designer
```

## Layout rules that save a round of screenshots

- Desktop chrome (header, device switch, panel toggle) lives **in the flow**, never `position: fixed` - fixed elements end up on top of the device at some window size.
- The desktop stage shrinks with **`zoom`**, computed from the device and the window in `useStageZoom`, not `transform: scale` - a transform leaves the layout box at full size.
- `min-height: 100%` needs a parent with a height - screens sit in a flex column that provides it.
- Grids use **`minmax(0, 1fr)`** so long words cannot widen a column.
- Text over photos goes on the calm part of the image (sky, studio wall), never over the product.

## License

[MIT](LICENSE). The sample brand, people and data are fictitious. Brand assets you add - logos, typefaces, photos - stay under their owners' terms.
