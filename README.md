# 🛩️ Salesforce Prototype Starter

A starter for **clickable web and mobile app prototypes on Salesforce-shaped data** - for pitches, bids and customer workshops. It runs in any browser, needs no org and no backend, looks like a native app on a phone, and shows on the desktop which Salesforce records and queries sit behind each screen.

![Salesforce Prototype Starter: invitation, home, asset, guides and advisor chat](docs/preview.jpg)

**[Open the live demo](https://svierk.github.io/salesforce-prototype-starter/)** - on a phone it runs full screen and can be added to the home screen.

The sample is a private client app for a fictitious limited-edition car, the _Meridian Aero_: invitation-only access, the customer's asset with configuration and technical data, guides as Knowledge articles, and a personal advisor with chat, appointments and requests. Rebrand it, rename it, or keep only the shell - the [🛩️ Prototype Pilot](https://github.com/svierk/salesforce-skills/tree/main/plugins/prototype-pilot) skill builds customer prototypes from it.

## What you get

| Part                      | What it does                                                                                                                                                   |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **App shell**             | Phone frame with status bar on the desktop, full screen on a real phone, tab bar, screen transitions, toasts, bottom sheets, a lightbox, PWA manifest          |
| **Salesforce data panel** | Beside the phone: the records, the object or API and the SOQL behind the current screen - the story of how the real app would work                             |
| **Presenter tab**         | Jump to any screen, reset the demo                                                                                                                             |
| **Deep links**            | `#home`, `#asset/specs`, `#asset/gallery`, `#guides/ka0Pr002`, `#advisor/chat`, `#advisor/requests`, `#verify` - for presenters, slides and screenshot scripts |
| **Live behaviour**        | Scripted advisor replies by keyword, a typing indicator, requests that walk a Case lifecycle (New → In progress central → local), searchable guides            |
| **Brand in one place**    | Colour tokens and font in `src/brand/theme.css`, names and image slots in `src/brand/brand.ts`, the logo in `src/brand/Logo.tsx`                               |

## Run

```bash
npm install
npm run dev      # http://localhost:5173 - also reachable from a phone in the same network
npm run build    # static build in dist/, deployable to any web host
```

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
  store.tsx     navigation, deep links, chat script, request lifecycle
  App.tsx       desktop header bar, phone, panel
scripts/        placeholders.mjs
```

## Layout rules that save a round of screenshots

- Desktop chrome (header, panel toggle) lives **in the flow**, never `position: fixed` - fixed elements end up on top of the phone at some window size.
- The desktop stage shrinks with **`zoom`**, not `transform: scale` - a transform leaves the layout box at full size.
- `min-height: 100%` needs a parent with a height - screens sit in a flex column that provides it.
- Grids use **`minmax(0, 1fr)`** so long words cannot widen a column.
- Text over photos goes on the calm part of the image (sky, studio wall), never over the product.

## License

[MIT](LICENSE). The sample brand, people and data are fictitious. Brand assets you add - logos, typefaces, photos - stay under their owners' terms.
