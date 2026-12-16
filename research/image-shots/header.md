# Image Shot List and Gemini Prompts

Goal: one accurate, consistently styled illustration for every move (78: `data/moves.ts` core moves plus `data/moves-research.ts`), saved as `public/moves/<move-id>.png`. Set `imageSrc` in whichever file defines the move, and change only that line.

Generated images are study visuals, not technical proof (see `image-backlog.md`). Every result gets checked against the "Check on the result" column before it is accepted.

This file is generated: edit `research/image-shots/shots.mjs` (scenes) or `research/image-shots/header.md` (this part), then run `node research/image-shots/build.mjs`.

## Audit summary (2026-12-16, branch `move-images`)

| Current image | Moves | Notes |
| --- | --- | --- |
| None (shows an auto "Position art" fallback, or nothing) | 40 | P1, highest priority. 23 core moves plus the 17 research moves added 2026-12-16 (Judo counters, ashi-guruma, kosoto-gake, sumi-gaeshi, yoko-shiho-gatame, guard kimura, guillotine, omoplata, KOB far-side armbar, baseball-bat choke). For Judo counters, W (white) is the person countering and B (blue) is the original attacker. |
| Shared placeholder board (`/branch-boards/*.svg`) | 16 | **Now P1.** Since 2026-12-16 the app hides all `.svg` art (Geoffrey: too abstract to read), so these moves show no image. Replace the `.svg` `imageSrc` with the PNG once one is accepted. |
| Old labelled Judo throw (`/throws/*.png`) | 17 moves (19 PNGs, incl. the v1 `ouchi-gari.png` and `seoi-nage.png`) | P3. Different style: portrait sketch with baked-in title text. When replaced, move the originals to `public/archive/throws/`. Never delete them. |
| Dedicated on-style BJJ (`/bjj-side-control/*.png`) | 5 | P4. Keep. Each has a small Gemini sparkle mark bottom-right. `cross-grip-control.png` is no-gi on a blue mat and the grip reads as at the face, so a redo is recommended. |

`public/position-fallbacks/` holds copies of the bjj-side-control PNGs plus position SVGs. The app no longer shows any SVG (boards or position fallbacks); the files stay on disk.

## Style guide

The house reference image is `public/bjj-side-control/paper-cutter-choke.png`.

- **Medium:** clean cartoon line art: even black outlines, flat fills with one soft shade, no texture, no painterly or photographic look.
- **Setting:** plain white/very light grey mat and plain white wall. No gym details, no other people, no blue mat.
- **Who's who (fixed for every image):** the person **doing** the move (tori, or the app user's role) wears a **white gi**. The partner (uke) wears a **blue gi**. Both wear black belts, are barefoot, have short hair or a shaved head, and calm, neutral faces. This holds for escapes too: the escaping bottom player wears white.
- **Handedness:** right-handed by default. In Judo, W's right hand grips B's left lapel and W's left hand grips B's right sleeve.
- **Camera:** side view at a slight downward angle (about 20°), both full bodies in frame, small margin. Pick the side that shows the key contact point (grip, hook, reaping leg) clearly.
- **Moment:** one frozen instant: the one named in the shot list. No motion lines, arrows, or ghosting.
- **Format:** 16:9 landscape, normalised on export to **1600 × 900 PNG** (crop or pad on white).
- **Never:** text, labels, numbers, arrows, logos, gi patches, watermarks, signatures. Gemini's sparkle mark in the corner gets cropped or cleaned off on export.
- **Anatomy check:** 2 arms and 2 legs each, 5 fingers per hand, elbows and knees bend the right way, and it's clear whose limb is whose where the bodies overlap.

## What we learned generating (2026-12-16)

- **Account:** use only Geoffrey's personal Pro account (gocre8, `gemini.google.com/u/1/...`). The school Edu account is not Pro and runs out of image quota; that was the earlier "not working" problem. Pro downloads are 2720×1530 and showed no visible sparkle mark.
- **Text prompts work for many positions** (Mount was accepted on the first try) but **not Side Control**: 4 attempts (text, text + style reference, a top-down pose sketch) all came back as the top man kneeling over the hips, parallel to the bottom man. Gemini ignored both the geometry text and the layout sketch.
- **Photo restyle** ("make a simple vector version of this image") keeps the pose of the source photo; use it for moves that text can't get right. The source must be correctly licensed: e.g. Wikimedia Commons CC BY, or the ViCoS BJJ positions dataset (CC BY-NC-SA 4.0; local copy in `~/Desktop/judo throws/many small images for judo throw references/`, labels in `~/Desktop/judo throws/vicos-annotations.json`). ViCoS frames are tiny (~430×230) sparring stills; filter by keypoints, crop, upscale ×3 before uploading. Credit the source in `image-backlog.md`.
- **Check the source pose at full size first.** A thumbnail of `Royce_Gracie_Demonstration_09.jpg` looked like side control; at full size it was ambiguous, and so was the restyle.
- **UI quirks:** after choosing 16:9 in the aspect menu, click Send once and wait 10 s before checking: a second click hits Stop ("You stopped this response"). A chat can end with "ran out of tool calls for this turn"; start a new chat instead of retrying in it.
- **Prompts name the figures "White" and "Blue";** Gemini doesn't know the W/B shorthand used in the table.

## Gemini workflow

1. Use **gemini.google.com** signed in with the school (Pro) account. Choose the image-making tool or model on screen ("Create image" or an image-capable model in the picker; Google renames these often).
2. **Attach the style reference every time:** upload `public/bjj-side-control/paper-cutter-choke.png`. Once some new images are accepted, also attach one accepted image from the **same position family** (e.g. the accepted Mount image when making mount attacks). The prompt tells Gemini to copy the style only, not the pose.
3. Paste one filled-in prompt from below. One move per message.
4. **Start a new chat every ~5 images**, or as soon as results drift: long chats make Gemini blend earlier poses into new ones.
5. If a result is close but wrong in one detail, ask for **one targeted edit** ("keep everything, but put the white gi's left sole on the blue gi's right ankle") rather than re-prompting from scratch.
6. If Gemini refuses a choke or joint lock, rephrase as "instructional sport grappling illustration, controlled training, partner safe", and drop words like "attack" or "finish".
7. Download at full size (the download button, not a screenshot). Then check it, crop or clean it, and save it as `public/moves/<move-id>.png`.

### Reusable prompt template

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional {judo | Brazilian jiu-jitsu} illustration of "{Move name}" ({Japanese name}).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: {scene from the shot list}
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

## Priority order

P1 moves showing no image (never had one, or had a now-hidden SVG board; base positions first) → P3 redo the labelled Judo throws → P4 optional redo of existing dedicated art.

Sources for "moment to depict": each move's `setup` and `steps` in `data/moves.ts`, plus standard Kodokan/BJJ mechanics where the data is silent. Where the two disagree, the row says so, with a confidence %.
