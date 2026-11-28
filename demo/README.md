# Demo video

`storyboard.mjs` records a 1:47 pitch walkthrough of this prototype in 16:9 (1920 × 1080) with the [🎬 Demo Designer](https://github.com/svierk/salesforce-skills/tree/main/plugins/demo-designer): the desktop stage with the device on the left and the Salesforce data panel on the right, captions, intro and outro cards, subtitles and chapter marks. It follows the click path in [checks/flow.json](../checks/flow.json) and ends with the device switch - phone, tablet and web.

| Chapter                 | Shows                                                                   |
| ----------------------- | ----------------------------------------------------------------------- |
| Intro                   | Logo, title, the three jobs of the app                                  |
| Invitation and identity | Invitation by the advisor, one-time code and Face ID                    |
| Journey                 | Countdown and milestones, the Journey records in the panel              |
| Product and specs       | Photo stage, configuration, technical data, the Asset in the panel      |
| Guides                  | Search and a Knowledge article                                          |
| Advisor and requests    | A request that becomes a Case, a question in the chat, the Case status  |
| Phone, tablet and web   | The device switch: sidebar on the tablet, top navigation in the browser |
| Outlook                 | From prototype to an app on Salesforce                                  |

After a rebrand, change the labels, captions and card data in the storyboard along with the screens - the structure stays.

## Record it

The Demo Designer's library and card template are copied in, not versioned here - from version 0.7 on; 0.6 refuses to click the device switch under the top caption band. A Chrome window opens while recording and must stay visible; frames and takes stay in a temporary folder.

```bash
npm run dev                                     # keep it running - http://localhost:5173
W=$(mktemp -d) && cp demo/* "$W" && cd "$W"
npm init -y && npm pkg set type=module && npm install playwright-core ffmpeg-static && npm approve-scripts ffmpeg-static
cp <demo-designer skill>/scripts/demo-kit.mjs <demo-designer skill>/assets/cards.html . && mkdir out
node storyboard.mjs                             # all scenes, about 3 minutes → out/v1/walkthrough.mp4, .srt, timeline.json
node storyboard.mjs advisor                     # one scene again, the others from out/
node storyboard.mjs --from guides               # a scene and everything after it
VERSION=v2 node storyboard.mjs                  # the next version, next to the last one
```

`timeline.json` holds each scene's start in the joined video - the time marks for a talk track.

What makes a prototype record well - a fresh load per scene, texts scoped to the device because the panel repeats them, scrolling inside the app's viewport, captions at the top - is in the storyboard's comments and in the [Prototype Pilot's delivery guide](https://github.com/svierk/salesforce-skills/blob/main/plugins/prototype-pilot/skills/salesforce-prototype-pilot/references/delivery.md#demo-video).
