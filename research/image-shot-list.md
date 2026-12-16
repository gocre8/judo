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

## Shot list (78 moves)

W = white gi = the person doing the move. B = blue gi = partner. Grips assume right-handed.

### P1 — no image shown (none, or a hidden SVG board)

| # | id | Move | Current image | Roles | Moment to depict | Check on the result |
|---|---|---|---|---|---|---|
| 1 | `side-control` | Side Control | none (auto fallback side-control.svg) | top: W, bottom: B | B lies flat on their back. W is perpendicular across B's chest, chest-to-chest, on W's knees and toes with hips low. W's head-side arm wraps under B's head; W's other arm blocks B's near hip. W's near knee is jammed against B's near hip, W's other knee against B's near shoulder/ear. B's near elbow is pinned. | W perpendicular, chest on chest; W NOT in mount; B's back flat. |
| 2 | `closed-guard` | Closed Guard | none (auto fallback closed-guard.svg) | bottom: W, top: B | W lies on their back with both legs wrapped around B's waist, ankles crossed behind B's back. B kneels upright between W's legs. W grips B's collar with one hand and B's sleeve at the wrist with the other, pulling B's posture forward and down. | Ankles crossed BEHIND B's back; B kneeling inside W's legs. |
| 3 | `back-control` | Back Control | none (auto fallback back-control.svg) | top/back: W, front: B | Both sit on the mat, facing the same direction, B in front. W's chest is glued to B's back. W's arms are in a seatbelt: one arm over B's shoulder, the other under B's opposite armpit, hands clasped on B's chest. W's legs hook inside B's thighs with heels at B's inner knees (hooks in). W's head is tight beside B's head on the side of the under-arm. | Hooks INSIDE B's thighs, feet not crossed; seatbelt = one over, one under. |
| 4 | `half-guard-bottom` | Half Guard Bottom | none (auto fallback half-guard.svg) | bottom: W, top: B | W lies on their side (not flat), facing B. B is on top, kneeling/posting over W. W's legs trap ONE of B's legs between W's knees (triangled at the shin/ankle). W has a deep underhook with the top arm under B's armpit, and the bottom arm frames against B's collarbone/neck. W's head is tucked low. | Exactly one of B's legs trapped; W on side, not flat. |
| 5 | `knee-on-belly` | Knee on Belly | none | top: W, bottom: B | B lies flat on their back. W is up on one knee: W's right shin lies diagonally across B's belly, knee near B's far hip, toes on the mat at B's near hip. W's other leg is extended out wide with the foot planted for balance. W grips B's far collar and near sleeve/belt, chest upright. | ONE knee on belly, other leg wide and posted; W's body upright, not lying down. |
| 6 | `kata-gatame` | Shoulder Hold (Kata Gatame) | none (auto fallback judo-newaza.svg) | top: W, bottom: B | B lies on their back. B's right arm is pushed straight up beside B's head so B's upper arm presses against the right side of B's own neck. W kneels at B's right side, chest low, and W's head presses B's trapped arm in against B's head; W's arms encircle B's head and trapped arm, hands clasped palm-to-palm. W's right knee is against B's side, W's left leg extended back wide for base. | B's OWN arm trapped against their neck inside W's arm circle; W's head on the outside of that arm. (Judo version: W stays on the trapped-arm side, about 70% confident; the BJJ arm-triangle finishes on the far side.) |
| 7 | `juji-gatame` | Cross Armlock (Ude-Hishigi-Juji-Gatame) | none (auto fallback judo-newaza.svg) | attacker: W, defender: B | Both lie on their backs, perpendicular, making a cross shape. W's hips are tight to B's shoulder. W's left leg lies across B's face/neck, W's right leg across B's chest, knees pinched together around B's straight right arm. W holds B's wrist against W's chest with B's thumb pointing up, and W's hips lift slightly under B's elbow. | B's thumb up; B's elbow above W's hips; W's legs over B's head and chest (not under). |
| 8 | `rear-naked-choke` | Rear Naked Choke | none (auto fallback back-control.svg) | back: W, front: B | Same seated back control as Back Control. W's right arm wraps around B's neck so the crook of W's elbow is under B's chin, centered on the throat; W's right hand grips W's own left biceps; W's left hand is behind B's head. W's chest stays on B's back with hooks in. | Elbow crook under chin (not forearm across windpipe); figure-four behind head. |
| 9 | `scissor-sweep` | Scissor Sweep | none (auto fallback closed-guard.svg) | bottom: W, top: B | B kneels in W's open guard. W is turned on their side toward B's left. W's top (right) shin lies horizontally across B's belly, knee near B's ribs. W's bottom (left) leg lies flat on the mat behind B's right knee. W grips B's collar with the right hand and B's right sleeve with the left, pulling B forward onto the shin. | One shin across belly, other leg low behind B's knee: a scissor shape. |
| 10 | `hip-bump-sweep` | Hip Bump Sweep | none (auto fallback closed-guard.svg) | bottom: W, top: B | B kneels upright in W's open guard. W has sat up tall on one elbow/hand (posted behind) with W's free arm reaching over B's right shoulder to wrap B's right arm. W's hips drive up and diagonally into B's chest so B is tipping backward over B's right side. | W sitting UP (not lying), hips lifted off the mat. |
| 11 | `triangle-choke` | Triangle Choke | none (auto fallback closed-guard.svg) | bottom: W, top: B | B kneels in W's guard with posture broken. W's left leg is over the back of B's neck, W's left ankle locked behind W's right knee (figure-four). B's right arm is inside the triangle across W's body; B's left arm is outside. W's hips are angled to the side and W's hands pull down on B's head. | One of B's arms INSIDE, one OUTSIDE; figure-four lock is ankle behind opposite knee. |
| 12 | `closed-guard-armbar` | Armbar from Guard | none (auto fallback closed-guard.svg) | bottom: W, top: B | B kneels in W's guard. W has pivoted perpendicular on their back; W's left leg is swung over B's face, W's right leg across B's back/shoulder line, knees pinching B's right arm. W holds B's right wrist to W's chest, thumb up, with B's elbow against W's hips. | W perpendicular to B; B's elbow at W's hips, thumb up. |
| 13 | `knee-cut-pass` | Knee Cut Pass | none (auto fallback half-guard.svg) | passer: W, guard: B | B lies on their back with legs in half guard. W is on top facing diagonally across: W's right knee slices across B's left thigh toward the mat on the far side, shin diagonal. W's left leg is posted wide behind. W's left arm underhooks B's far arm/head; W's right hand controls B's near collar or sleeve. W's chest is low. | W's knee cuts ACROSS B's thigh at a diagonal; W's chest low. |
| 14 | `leg-drag` | Leg Drag | none | passer: W, guard: B | B lies on their back. W stands/kneels beside B's hips. W has dragged both of B's legs across W's own body to W's right side, B's knees pointing away from W. W's right hip and thigh pin B's legs to the mat, W's left hand grips B's far collar or hip, and B's upper body faces partly away. | Both of B's legs stacked on one side of W's hip; B's hips turned away from W. |
| 15 | `side-control-triangle` | Side-Control Triangle | none (auto fallback side-control.svg) | top: W, bottom: B | B lies on their back. W has rotated toward B's head, almost north-south, legs swinging: W's left leg is over B's chest and W's right leg under B's head; B's near arm is trapped inside the leg lock. The figure-four is closing around B's neck and shoulder from the top. | Leg triangle locked from TOP side over B's neck and one arm. |
| 16 | `seoi-otoshi` | Shoulder Drop (Seoi Otoshi) | none (auto fallback standing.svg) | tori: W, uke: B | Standing throw. W has turned in with back against B's front and dropped onto both knees, low. W's right elbow is under B's right armpit, both hands gripping B's lapel and sleeve, pulling B forward and down over W's right shoulder. B is pitched forward on tiptoe, falling over W's back. | W on knees, back to B's front; B pitched forward, not backward. |
| 17 | `okuri-eri-jime` | Sliding Collar Choke (Okuri Eri Jime) | none (auto fallback judo-newaza.svg) | attacker: W (behind), defender: B | Both seated on the mat, W behind B. W's right hand reaches around B's neck and grips B's left collar high, near the ear; W's left hand slides under B's left armpit and grips B's right lapel low, pulling it down. The collar lines tighten across both sides of B's neck. | W BEHIND B; collar crosses the neck; high grip near B's ear. |
| 18 | `butterfly-sweep` | Butterfly Sweep | none (auto fallback half-guard.svg) | bottom: W, top: B | B kneels facing W. W sits up close, chest to B's chest. W's left foot is hooked inside B's right thigh (butterfly hook), W's right arm underhooks deeply under B's left armpit. W falls to W's left side while the hook lifts B's right leg up, tipping B over W's left shoulder. | Hook inside B's thigh lifting UP; W tipping to the side, not backward. |
| 19 | `upa-escape` | Upa Escape | none (auto fallback mount.svg) | bottom: W, top: B | B is in mount on W. W has trapped B's right arm against W's chest with both hands and blocked B's right foot with W's right foot. W bridges hard, hips high off the mat, rolling B over W's right shoulder line. B is tipping sideways. | Arm and SAME-SIDE foot trapped; bridge angled over the shoulder, not straight up. |
| 20 | `elbow-escape` | Elbow Escape | none (auto fallback mount.svg) | bottom: W, top: B | B is in mount on W. W has turned onto one side, elbows tight, and shrimped the hips away. W's bottom elbow touches W's bottom knee. W's knee is sliding inside B's leg, recovering half guard, while W's top hand frames on B's hip. | W on side, elbow-to-knee connection; knee sliding inside B's leg. |
| 21 | `side-control-hip-escape` | Side Control Hip Escape | none (auto fallback side-control.svg) | bottom: W, top: B | B is in side control on W. W has turned on their side facing B with forearm frames: one forearm against B's neck/collarbone, the other hand against B's hip. W's hips have shrimped away, opening space, and W's bottom knee is sliding into the gap between them. | Frames on neck and hip; W's knee inserting into the gap. |
| 22 | `back-escape` | Back Escape | none (auto fallback back-control.svg) | escaping: W (front), attacker: B (behind) | B has back control from behind with hooks in. W is defending: both of W's hands pull down B's choking arm at the wrist, and W has slid down so W's shoulders are on the mat on one side, W's head turned toward that side. W's hips are scooting over B's lower hook. | W's hands on the CHOKING arm; W's shoulders sliding to the mat. |
| 23 | `yoko-shiho-gatame` | Side Four-Quarter Hold (Yoko Shiho Gatame) | none (auto fallback judo-newaza.svg) | top: W, bottom: B | B lies flat on their back. W lies chest-to-chest across B, perpendicular to B's body, knees on the mat tight against B's side, hips low. W's near (legs-side) arm passes between B's legs and grips B's belt or trousers; W's far arm passes under B's neck and grips B's collar. | W's arm BETWEEN B's legs; other arm under the neck; W perpendicular. |
| 24 | `guard-kimura` | Kimura from Guard | none (auto fallback closed-guard.svg) | bottom: W, top: B | W is on their back with the guard opened and hips shifted out to W's right side. B kneels, posting B's right hand on the mat. W's left hand grips B's right wrist; W's right arm reaches over B's right shoulder, under B's arm, and grips W's own left wrist (figure-four). B's arm is bent 90 degrees, rotating up toward B's head. | Figure-four: W grips own wrist; B's elbow bent 90 degrees. |
| 25 | `guillotine-choke` | Guillotine Choke | none (auto fallback closed-guard.svg) | bottom: W, top: B | W is on their back with closed guard, ankles crossed behind B's back. B's head is tucked under W's right armpit. W's right forearm runs under B's throat, W's hands are clasped, and W's right elbow is pulled tight to W's side. W's hips push away from B. | Forearm under the THROAT, B's head under W's armpit. |
| 26 | `omoplata` | Omoplata | none (auto fallback closed-guard.svg) | attacker: W, defender: B | B is face down on knees and elbows. W sits up beside B's right shoulder, legs folded over B's shoulder so B's right arm is trapped under W's thigh, bent behind B's back. W's right hand holds B's far hip or belt; W leans forward slowly. | B's arm trapped under W's LEGS, bent behind B's back; B face down. |
| 27 | `kob-far-side-armbar` | Far-Side Armbar from Knee on Belly | none | attacker: W, defender: B | Finish of the transition from knee on belly. B lies on their back. W sits down close to B's far shoulder, perpendicular, one leg across B's face and one across B's chest, knees pinched around B's straight arm (the arm that was pushing), thumb up, hips lifting under B's elbow. | Like juji-gatame: B's thumb up, elbow above W's hips. |
| 28 | `baseball-bat-choke` | Baseball-Bat Choke | none | top: W, bottom: B | B lies flat on their back. W is in knee on belly on B's right side, with both hands in B's near collar: one thumb-in, the other right beside it, like holding a baseball bat. W is stepping around toward B's head, turning so W's forearms twist across B's neck. | Both hands in the SAME collar side by side; W's knee on B's belly. |
| 29 | `uchi-mata-sukashi` | Inner Thigh Void (Uchi Mata Sukashi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B has turned in for uchi-mata, back to W's chest, and B's right leg is sweeping high between W's legs, but W has slid the attacked leg back and away, so B's leg sweeps empty air. W stands upright, hands turning B forward over the gap. B pitches forward off balance. | B's sweeping leg hits NOTHING; W upright, not lifted. |
| 30 | `osoto-gaeshi` | Large Outer Reap Counter (Osoto Gaeshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B attacks osoto-gari: B's right leg is behind W's right leg. W stays upright, pulls B's chest in tight, and W's right leg reaps back against B's leg, turning the reap back onto B. B is now the one falling backward. | B falling backward; W upright. Which leg W reaps: data says B's supporting leg; check with instructor (about 55% confident on exact leg). |
| 31 | `tsubame-gaeshi` | Swallow Counter (Tsubame Gaeshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B's left foot is sweeping at W's right ankle (a de-ashi-harai). W has lifted the right foot just over B's sweep and is bringing the sole down onto the outside of B's sweeping foot, sweeping it on in the same direction. B's hands are turning and B tips sideways. | W's foot ABOVE and onto B's sweeping foot. |
| 32 | `kouchi-gaeshi` | Small Inner Reap Counter (Kouchi Gaeshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B's right foot is reaping inside W's right heel (kouchi-gari), but W has lifted the attacked foot so B's reaping foot is in the air. W turns the body and pulls with the hands, throwing B toward the side of B's reaping leg. | B on ONE leg with the reaping foot in the air; W turned. |
| 33 | `ouchi-gaeshi` | Large Inner Reap Counter (Ouchi Gaeshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B's right leg is hooked inside W's left leg (ouchi-gari). W has let the hooked leg rise with B's reap and is turning the hips and pulling B forward with the hands. B is on one leg, falling. | W's hooked leg is RAISED, not planted. |
| 34 | `harai-goshi-gaeshi` | Sweeping Hip Counter (Harai Goshi Gaeshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B has turned in for harai-goshi, B's right leg rising to sweep. W's hips are lowered behind B, and W's leg reaps B's standing left leg from behind while W's hands pull B back. B falls backward. | W reaps B's STANDING leg from behind; W's hips low. |
| 35 | `ushiro-goshi` | Rear Hip Throw (Ushiro Goshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B has turned in for a hip throw, back to W's front. W has sunk the hips below B's, wrapped both arms around B's waist, and lifted B straight up off the mat. B is in the air in front of W, about to be dropped backward. | B lifted, back to W's chest; W lifts with the hips, back straight. |
| 36 | `utsuri-goshi` | Changing Hip Throw (Utsuri Goshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B is lifted in the air in front of W (as in ushiro-goshi). While B is airborne, W's hips have stepped across in front of B's hips, so B is now landing over W's hip into a forward hip throw. | B airborne; W's hips switching IN FRONT of B's. |
| 37 | `ashi-guruma` | Leg Wheel (Ashi Guruma) | none (auto fallback standing.svg) | tori: W, uke: B | W has turned in front of B. W's right leg is straight and placed across the front of B's right knee (higher than tai-otoshi). W's hands wheel B forward over the blocking leg; B pitches forward. | Straight leg across the KNEE (higher than tai-otoshi). |
| 38 | `kosoto-gake` | Small Outer Hook (Kosoto Gake) | none (auto fallback standing.svg) | tori: W, uke: B | B steps back, all weight on the right heel. W follows close and hooks the back of B's right heel with the sole of W's left foot, while W's hands and chest drive B backward over the hooked heel. | HOOK (not sweep) at the heel; W's chest driving. |
| 39 | `sumi-gaeshi` | Corner Reversal (Sumi Gaeshi) | none (auto fallback standing.svg) | tori: W, uke: B | B is squatting low and square. W has sat down close to W's own heel and is rolling back, W's right instep behind B's left knee/inner thigh, hands pulling B forward. B is lifted over W's shoulder. | W sitting/rolling back; instep behind B's KNEE; B over the shoulder. |
| 40 | `kesa-gatame` | Scarf Hold (Kesa Gatame) | placeholder board `/branch-boards/kesa-gatame-board.svg` | top: W, bottom: B | B lies flat on their back. W sits on the mat beside B's right side, facing B's head, W's right hip against B's ribs. W's right arm wraps around B's neck, W's left arm clamps B's right arm under W's armpit. W's legs spread wide: right leg forward bent, left leg back. W's chest presses B's chest. | W SITS beside B (not on knees); B's arm clamped under W's armpit. |
| 41 | `north-south` | North-South | placeholder board `/branch-boards/north-south-board.svg` | top: W, bottom: B | B lies flat on their back. W lies on top head-to-toe: W's chest on B's chest, W's head toward B's belly, W's knees on the mat beyond B's head. W's arms are tight to B's sides, elbows blocking B's arms. | Bodies aligned head-to-toe in a straight line. |
| 42 | `side-control-americana` | Side-Control Americana | placeholder board `/branch-boards/side-control-arm-attacks.svg` | top: W, bottom: B | B lies on their back, W in side control on B's right side, chest across B. B's far (left) arm is bent at 90 degrees, back of the hand flat on the mat beside B's head, palm up, forming an L that points toward B's head. W's left hand pins B's left wrist to the mat; W's right arm threads under B's left upper arm and grips W's own left wrist (figure-four). W lifts B's elbow slightly. | B's hand points toward B's HEAD, palm up; W grips own wrist. NOTE: the app data says 'near arm'; the standard side-control americana attacks the FAR arm (about 85% confident). Geoffrey to confirm which one to draw. |
| 43 | `side-control-kimura` | Side-Control Kimura | placeholder board `/branch-boards/side-control-arm-attacks.svg` | top: W, bottom: B | B lies on their back, W in side control. B's near arm is bent with the hand pointing DOWN toward B's hips, rotated behind B's back. W's hand grips B's wrist; W's other arm reaches over and under B's upper arm to grip W's own wrist (figure-four). W rotates B's hand away from B's body behind the back. | B's hand points toward the HIPS (opposite of americana). |
| 44 | `side-control-straight-armbar` | Side-Control Straight Armbar | placeholder board `/branch-boards/side-control-arm-attacks.svg` | top: W, bottom: B | B lies on their back, W in side control. B's near arm is straight, palm up, held against W's chest or thigh. W pins B's wrist and applies pressure just above B's elbow with W's forearm or knee so the elbow joint bends backward slightly. | B's arm STRAIGHT; pressure at the elbow. |
| 45 | `mounted-armbar` | Mounted Armbar | placeholder board `/branch-boards/mount-attacks.svg` | attacker: W, defender: B | From mount, W has swung the left leg over B's face and is sitting low beside B's right shoulder, about to fall back. W hugs B's straight right arm to W's chest, thumb up; W's knees pinch B's arm. | W transitioning from mount; B's arm straight, thumb up. |
| 46 | `americana-from-mount` | Americana from Mount | placeholder board `/branch-boards/mount-attacks.svg` | top: W, bottom: B | W in mount on B. B's right arm is bent at 90 degrees with the back of the hand pinned flat to the mat beside B's head, palm up. W's left hand pins B's right wrist; W's right arm threads under B's right upper arm and grips W's own left wrist (figure-four). W's chest is low over B. | Same 'stop sign' L-shape as americana; W in mount. |
| 47 | `ezekiel-choke` | Ezekiel Choke | placeholder board `/branch-boards/mount-attacks.svg` | top: W, bottom: B | W in mount on B, leaning forward. W's right hand is inside W's own left sleeve; W's left forearm lies across the front of B's neck; W's right hand reaches behind B's head. W's chest is low. | Hand INSIDE own sleeve; forearm across neck. |
| 48 | `cross-collar-choke-from-mount` | Cross-Collar Choke from Mount | placeholder board `/branch-boards/mount-attacks.svg` | top: W, bottom: B | W in mount on B, leaning forward. W's right hand grips deep inside B's left collar (thumb in), W's left hand grips deep inside B's right collar, forearms crossing in an X in front of B's neck. W's elbows close toward the mat. | W's forearms make an X; thumbs in the collar. |
| 49 | `kesa-leg-americana` | Kesa Leg Americana | placeholder board `/branch-boards/kesa-gatame-board.svg` | top: W, bottom: B | W in kesa gatame on B's right side. B's right arm is bent at the elbow and hooked behind W's right knee (W's bottom leg). W's leg clamps the arm while W leans back, rotating B's shoulder. | B's arm trapped in the crook of W's LEG. |
| 50 | `kesa-leg-straight-armbar` | Kesa Leg Straight Armbar | placeholder board `/branch-boards/kesa-gatame-board.svg` | top: W, bottom: B | W in kesa gatame on B's right side. B's right arm is straight, palm up, lying across W's thighs. W's legs trap the arm, one above and one below the elbow, bending it backward. | B's arm STRAIGHT across W's thighs. |
| 51 | `kesa-head-and-arm-choke` | Kesa Head-and-Arm Choke | placeholder board `/branch-boards/kesa-gatame-board.svg` | top: W, bottom: B | B lies on their back. B's right arm is pushed up beside B's own head, trapped against B's neck by W's shoulder and head. W's arms encircle B's head and arm. W walks belly-down beside B, chest heavy. | B's own arm trapped against B's neck; W belly-down. |
| 52 | `kesa-kneebar` | Kesa Kneebar | placeholder board `/branch-boards/kesa-gatame-board.svg` | attacker: W, defender: B | B has rolled onto their side. W holds B's right leg straight, with B's knee against W's hips. W lies on their side, legs pinching B's thigh, arms hugging B's ankle to W's chest, hips extending. | B's knee at W's hips; B's leg straight. |
| 53 | `north-south-triangle` | North-South Triangle | placeholder board `/branch-boards/north-south-board.svg` | top: W, bottom: B | W lies in north-south over B's head, then has wrapped both of W's legs around B's neck and one arm in a leg triangle from the top. W's chest is on B's lower torso, W's hands grip B's legs or belt. W stretches long away from B's head. | Triangle from north-south; W reaching toward B's legs. |
| 54 | `north-south-choke` | North-South Choke | placeholder board `/branch-boards/north-south-board.svg` | top: W, bottom: B | W in north-south on B, chest on chest. W's right arm is slid deep under B's head, biceps against one side of B's neck, W's lat covering the other side. W's hips drop low, pressure toward B's head. | Biceps (not forearm) at the neck; north-south alignment. |
| 55 | `kimura-from-turtle` | Kimura from Turtle | placeholder board `/branch-boards/turtle-kimura-board.svg` | top: W, bottom: B | B is turtled on knees and elbows. W is on top at B's side, chest on B's back. W's right arm reaches under B's near arm and grips W's left wrist, which holds B's wrist (figure-four). W's weight presses B's shoulder down. | B on knees and elbows; figure-four on B's near arm. |

### P3 — redo labelled Judo throw

| # | id | Move | Current image | Roles | Moment to depict | Check on the result |
|---|---|---|---|---|---|---|
| 56 | `tomoe-nage` | Circle Throw (Tomoe Nage) | dedicated `/throws/tomoe-nage.png` | tori: W, uke: B | W has dropped onto their back under B. W's right foot sole is pressed into B's belly at the belt; W's hands pull B's lapel and sleeve. B is pulled forward over W's head, B's feet leaving the mat. | Foot at the belt line (not chest/groin); B arcs OVER W's head. |
| 57 | `uchi-mata` | Inner Thigh Throw (Uchi Mata) | dedicated `/throws/uchi-mata.png` | tori: W, uke: B | W has turned in with W's back to B's chest, standing on the left leg with the knee bent. W's right leg swings up and back between B's legs, lifting B's inner left thigh. B is lifted onto tiptoe and rotating forward over W. | Reaping leg rises BETWEEN B's legs against the inner thigh. |
| 58 | `harai-goshi` | Sweeping Hip Throw (Harai Goshi) | dedicated `/throws/harai-goshi.png` | tori: W, uke: B | W has turned in with W's right hip across the front of B's hips, back to B's chest. W's right leg is straight, sweeping back against the front/outside of B's right thigh. B is lifted over W's hip and swept off both feet. | W's leg straight, sweeping B's right thigh from the FRONT-OUTSIDE. |
| 59 | `tai-otoshi` | Body Drop (Tai Otoshi) | dedicated `/throws/tai-otoshi.png` | tori: W, uke: B | W has turned in front of B without hip contact. W's right leg extends across the outside of B's right shin, foot planted, as a block. W's left knee is bent. W's hands steer B forward and down over the extended leg. | No hip contact; W's leg is a straight block below B's knee. |
| 60 | `tsurikomi-goshi` | Lifting Pulling Hip (Tsurikomi Goshi) | dedicated `/throws/tsurikomi-goshi.png` | tori: W, uke: B | W has dropped low, knees bent, hips BELOW B's belt and against B's front. W's right hand on B's lapel lifts up; W's left hand pulls B's sleeve. B is loaded over W's hips, rising onto tiptoe. | W's hips below B's belt; lapel hand lifting upward. |
| 61 | `okuriashi-harai` | Following Foot Sweep (Okuriashi Harai) | dedicated `/throws/okuriashi-harai.png` | tori: W, uke: B | Both are moving sideways. W sweeps with the sole of the left foot against the outside of B's trailing right ankle, pushing it into B's leading left foot. Both of B's feet are lifted together off the mat; W's hands lift and guide B over. | Both of B's feet swept TOGETHER, sideways. |
| 62 | `koshi-guruma` | Hip Wheel (Koshi Guruma) | dedicated `/throws/koshi-guruma.png` | tori: W, uke: B | W has turned in with the right arm wrapped around B's neck. W's hips are thrust well past B's hips (deeper than o-goshi). B is wheeling over W's hip, B's legs swinging up. | W's arm around the NECK; W's hips past B's hips. |
| 63 | `deashi-harai` | Forward Foot Sweep (Deashi Harai) | dedicated `/throws/deashi-harai.png` | tori: W, uke: B | B is stepping forward with the right foot. Just before that foot takes weight, W sweeps it with the sole of the left foot, ankle hooked and toes pointing down, at B's ankle. B's foot is swept forward-sideways off the mat; W's hands pull B over the sweep. | Sweep at the ANKLE with the sole, not a kick at the shin. |
| 64 | `kosoto-gari` | Small Outside Reap (Kosoto Gari) | dedicated `/throws/kosoto-gari.png` | tori: W, uke: B | W has stepped close to B's right side. W's left foot reaps the back of B's right heel from the outside, pulling it forward. W's hands push B back and down over that heel. B is falling backward. | Reap at the HEEL from outside-behind; B falls backward. |
| 65 | `kouchi-gari` | Small Inner Reap (Kouchi Gari) | dedicated `/throws/kouchi-gari.png` | tori: W, uke: B | W steps in close. W's right foot sole reaps the inside-back of B's right heel, sliding it forward. B is falling backward, weight on that heel. | Reap from the INSIDE at the heel. |
| 66 | `hiza-guruma` | Knee Wheel (Hiza Guruma) | dedicated `/throws/hiza-guruma.png` | tori: W, uke: B | B steps forward with the right leg. W's left sole blocks the front of B's right knee, just below the kneecap. W's hands rotate B like turning a steering wheel, wheeling B over the blocked knee. | Block at the KNEE (not ankle, not thigh). |
| 67 | `sasae-tsurikomi-ashi` | Lifting Pulling Ankle Block (Sasae Tsurikomi Ashi) | dedicated `/throws/sasae-tsurikomi-ashi.png` | tori: W, uke: B | B is stepping forward. W's left sole blocks the front of B's right ankle. W leans back slightly, hands lifting and rotating B forward over the blocked ankle. | Block at the ANKLE (lower than hiza guruma). |
| 68 | `uki-goshi` | Floating Hip (Uki Goshi) | dedicated `/throws/uki-goshi.png` | tori: W, uke: B | W's right arm wraps around B's waist/back; W's hip is shallowly in front of B's hips, lightly brushing. B is floating around W's hip, rotating forward. | Shallow hip, arm around waist; less hip than o-goshi. |
| 69 | `osoto-gari` | Large Outer Reaping (Osoto Gari) | dedicated `/throws/osoto-gari.png` | tori: W, uke: B | W has stepped the left foot beside B's right foot and is chest-to-chest. W's right leg swings back, reaping the back of B's right thigh with the back of W's thigh. B is falling backward, B's right leg lifted. | W chest-to-chest, reaping the BACK of B's thigh; B falls backward. |
| 70 | `o-goshi` | Major Hip Throw (O Goshi) | dedicated `/throws/o-goshi.png` | tori: W, uke: B | W has turned in, back to B's chest, W's right arm wrapped around B's back at the belt, W's hips fully below and across B's hips. B is lifted off both feet, rolling over W's hips. | Arm around the BACK (not the neck); hips fully across. |
| 71 | `ouchi-gari` | Big Inner Reaping (Ouchi Gari) | dedicated `/throws/ouchi-gari-v2.png` | tori: W, uke: B | W has stepped in close between B's legs. W's right calf hooks the inside of B's left calf and reaps it outward. W's hands drive B backward. B is falling backward with the left leg lifting. | W's leg reaps from INSIDE B's legs. |
| 72 | `seoi-nage` | Two Arm Shoulder Throw (Seoi Nage) | dedicated `/throws/seoi-nage-v2.png` | tori: W, uke: B | W has turned in with back to B's chest, W's knees bent low. W's right elbow is tucked under B's right armpit; both hands grip B's lapel and sleeve. B is loaded across W's back and shoulders, about to go over W's right shoulder. | W's elbow under B's armpit; B over the SHOULDER, not the hip. |

### P4 — existing dedicated (optional redo)

| # | id | Move | Current image | Roles | Moment to depict | Check on the result |
|---|---|---|---|---|---|---|
| 73 | `mount` | Mount | dedicated `/moves/mount.png` | top: W, bottom: B | B lies flat on their back. W sits upright astride B's belly/lower ribs, knees on the mat high and tight to B's armpits, feet hooked lightly under B's thighs. W's hands rest on B's chest. B's elbows are tucked, hands pushing on W's hips. | W's knees on the mat (not squatting on feet). ACCEPTED 2026-12-16 (sits a little low, on the hips). |
| 74 | `super-chill-cross-side` | Super Chill Position (Cross Side Control) | dedicated `/bjj-side-control/super-chill-cross-side.png` | top: W, bottom: B | W in cross side on B: W's far arm underhooks B's far arm, W's hand rests by W's own face; W's knee is under B's near shoulder; W plucks B's near elbow tight to W's body; W's hips are angled toward B's legs. | Matches current image; redo only to remove the sparkle mark and switch to white mat. |
| 75 | `paper-cutter-choke` | Paper Cutter Choke | dedicated `/bjj-side-control/paper-cutter-choke.png` | top: W, bottom: B | W in side control. W's arm wraps around B's neck, fingers in B's far collar near the shoulder; W's elbow is kicked out and driven down toward the mat. B's chin is turned up. | Current image is on style; keep it. |
| 76 | `cross-side-crucifix` | Cross Side Crucifix | dedicated `/bjj-side-control/cross-side-crucifix-step-over.png` | top: W, bottom: B | W in cross side; W steps a leg over B's near arm, trapping it between W's legs; W's chest stays on B. | Current image is acceptable. |
| 77 | `cross-side-wrist-lock` | Cross Side Wrist Lock | dedicated `/bjj-side-control/cross-side-wrist-lock.png` | top: W, bottom: B | W in cross side; W isolates B's near wrist and folds it while the shoulder stays pinned. | Current image is acceptable. |
| 78 | `cross-grip-mount-control` | Cross Grip Mount Control | dedicated `/bjj-side-control/cross-grip-control.png` | top: W, bottom: B | W in mount on B. W reaches across B's body, palm up, and grips B's far wrist (W's right hand on B's right wrist). W's other hand is posted by B's head. | Current image is no-gi on a blue mat and the grip reads as at the face: REDO RECOMMENDED. |

## Filled-in prompts

Each block is the full text to paste into Gemini (after attaching the style reference). Same order as the shot list.

### 1. Side Control — `side-control`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side Control".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies flat on their back. White is perpendicular across Blue's chest, chest-to-chest, on White's knees and toes with hips low. White's head-side arm wraps under Blue's head; White's other arm blocks Blue's near hip. White's near knee is jammed against Blue's near hip, White's other knee against Blue's near shoulder/ear. Blue's near elbow is pinned.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 2. Closed Guard — `closed-guard`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Closed Guard".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White lies on their back with both legs wrapped around Blue's waist, ankles crossed behind Blue's back. Blue kneels upright between White's legs. White grips Blue's collar with one hand and Blue's sleeve at the wrist with the other, pulling Blue's posture forward and down.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 3. Back Control — `back-control`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Back Control".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Both sit on the mat, facing the same direction, Blue in front. White's chest is glued to Blue's back. White's arms are in a seatbelt: one arm over Blue's shoulder, the other under Blue's opposite armpit, hands clasped on Blue's chest. White's legs hook inside Blue's thighs with heels at Blue's inner knees (hooks in). White's head is tight beside Blue's head on the side of the under-arm.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 4. Half Guard Bottom — `half-guard-bottom`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Half Guard Bottom".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White lies on their side (not flat), facing Blue. Blue is on top, kneeling/posting over White. White's legs trap ONE of Blue's legs between White's knees (triangled at the shin/ankle). White has a deep underhook with the top arm under Blue's armpit, and the bottom arm frames against Blue's collarbone/neck. White's head is tucked low.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 5. Knee on Belly — `knee-on-belly`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Knee on Belly".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies flat on their back. White is up on one knee: White's right shin lies diagonally across Blue's belly, knee near Blue's far hip, toes on the mat at Blue's near hip. White's other leg is extended out wide with the foot planted for balance. White grips Blue's far collar and near sleeve/belt, chest upright.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 6. Shoulder Hold — `kata-gatame`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Shoulder Hold" (Kata Gatame).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies on their back. Blue's right arm is pushed straight up beside Blue's head so Blue's upper arm presses against the right side of Blue's own neck. White kneels at Blue's right side, chest low, and White's head presses Blue's trapped arm in against Blue's head; White's arms encircle Blue's head and trapped arm, hands clasped palm-to-palm. White's right knee is against Blue's side, White's left leg extended back wide for base.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 7. Cross Armlock — `juji-gatame`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Cross Armlock" (Ude-Hishigi-Juji-Gatame).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Both lie on their backs, perpendicular, making a cross shape. White's hips are tight to Blue's shoulder. White's left leg lies across Blue's face/neck, White's right leg across Blue's chest, knees pinched together around Blue's straight right arm. White holds Blue's wrist against White's chest with Blue's thumb pointing up, and White's hips lift slightly under Blue's elbow.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 8. Rear Naked Choke — `rear-naked-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Rear Naked Choke".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Same seated back control as Back Control. White's right arm wraps around Blue's neck so the crook of White's elbow is under Blue's chin, centered on the throat; White's right hand grips White's own left biceps; White's left hand is behind Blue's head. White's chest stays on Blue's back with hooks in.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 9. Scissor Sweep — `scissor-sweep`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Scissor Sweep".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue kneels in White's open guard. White is turned on their side toward Blue's left. White's top (right) shin lies horizontally across Blue's belly, knee near Blue's ribs. White's bottom (left) leg lies flat on the mat behind Blue's right knee. White grips Blue's collar with the right hand and Blue's right sleeve with the left, pulling Blue forward onto the shin.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 10. Hip Bump Sweep — `hip-bump-sweep`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Hip Bump Sweep".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue kneels upright in White's open guard. White has sat up tall on one elbow/hand (posted behind) with White's free arm reaching over Blue's right shoulder to wrap Blue's right arm. White's hips drive up and diagonally into Blue's chest so Blue is tipping backward over Blue's right side.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 11. Triangle Choke — `triangle-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Triangle Choke".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue kneels in White's guard with posture broken. White's left leg is over the back of Blue's neck, White's left ankle locked behind White's right knee (figure-four). Blue's right arm is inside the triangle across White's body; Blue's left arm is outside. White's hips are angled to the side and White's hands pull down on Blue's head.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 12. Armbar from Guard — `closed-guard-armbar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Armbar from Guard".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue kneels in White's guard. White has pivoted perpendicular on their back; White's left leg is swung over Blue's face, White's right leg across Blue's back/shoulder line, knees pinching Blue's right arm. White holds Blue's right wrist to White's chest, thumb up, with Blue's elbow against White's hips.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 13. Knee Cut Pass — `knee-cut-pass`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Knee Cut Pass".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies on their back with legs in half guard. White is on top facing diagonally across: White's right knee slices across Blue's left thigh toward the mat on the far side, shin diagonal. White's left leg is posted wide behind. White's left arm underhooks Blue's far arm/head; White's right hand controls Blue's near collar or sleeve. White's chest is low.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 14. Leg Drag — `leg-drag`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Leg Drag".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies on their back. White stands/kneels beside Blue's hips. White has dragged both of Blue's legs across White's own body to White's right side, Blue's knees pointing away from White. White's right hip and thigh pin Blue's legs to the mat, White's left hand grips Blue's far collar or hip, and Blue's upper body faces partly away.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 15. Side-Control Triangle — `side-control-triangle`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side-Control Triangle".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies on their back. White has rotated toward Blue's head, almost north-south, legs swinging: White's left leg is over Blue's chest and White's right leg under Blue's head; Blue's near arm is trapped inside the leg lock. The figure-four is closing around Blue's neck and shoulder from the top.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 16. Shoulder Drop — `seoi-otoshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Shoulder Drop" (Seoi Otoshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Standing throw. White has turned in with back against Blue's front and dropped onto both knees, low. White's right elbow is under Blue's right armpit, both hands gripping Blue's lapel and sleeve, pulling Blue forward and down over White's right shoulder. Blue is pitched forward on tiptoe, falling over White's back.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 17. Sliding Collar Choke — `okuri-eri-jime`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Sliding Collar Choke" (Okuri Eri Jime).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Both seated on the mat, White behind Blue. White's right hand reaches around Blue's neck and grips Blue's left collar high, near the ear; White's left hand slides under Blue's left armpit and grips Blue's right lapel low, pulling it down. The collar lines tighten across both sides of Blue's neck.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 18. Butterfly Sweep — `butterfly-sweep`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Butterfly Sweep".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue kneels facing White. White sits up close, chest to Blue's chest. White's left foot is hooked inside Blue's right thigh (butterfly hook), White's right arm underhooks deeply under Blue's left armpit. White falls to White's left side while the hook lifts Blue's right leg up, tipping Blue over White's left shoulder.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 19. Upa Escape — `upa-escape`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Upa Escape".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue is in mount on White. White has trapped Blue's right arm against White's chest with both hands and blocked Blue's right foot with White's right foot. White bridges hard, hips high off the mat, rolling Blue over White's right shoulder line. Blue is tipping sideways.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 20. Elbow Escape — `elbow-escape`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Elbow Escape".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue is in mount on White. White has turned onto one side, elbows tight, and shrimped the hips away. White's bottom elbow touches White's bottom knee. White's knee is sliding inside Blue's leg, recovering half guard, while White's top hand frames on Blue's hip.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 21. Side Control Hip Escape — `side-control-hip-escape`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side Control Hip Escape".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue is in side control on White. White has turned on their side facing Blue with forearm frames: one forearm against Blue's neck/collarbone, the other hand against Blue's hip. White's hips have shrimped away, opening space, and White's bottom knee is sliding into the gap between them.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 22. Back Escape — `back-escape`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Back Escape".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue has back control from behind with hooks in. White is defending: both of White's hands pull down Blue's choking arm at the wrist, and White has slid down so White's shoulders are on the mat on one side, White's head turned toward that side. White's hips are scooting over Blue's lower hook.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 23. Side Four-Quarter Hold — `yoko-shiho-gatame`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Side Four-Quarter Hold" (Yoko Shiho Gatame).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies flat on their back. White lies chest-to-chest across Blue, perpendicular to Blue's body, knees on the mat tight against Blue's side, hips low. White's near (legs-side) arm passes between Blue's legs and grips Blue's belt or trousers; White's far arm passes under Blue's neck and grips Blue's collar.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 24. Kimura from Guard — `guard-kimura`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kimura from Guard".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White is on their back with the guard opened and hips shifted out to White's right side. Blue kneels, posting Blue's right hand on the mat. White's left hand grips Blue's right wrist; White's right arm reaches over Blue's right shoulder, under Blue's arm, and grips White's own left wrist (figure-four). Blue's arm is bent 90 degrees, rotating up toward Blue's head.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 25. Guillotine Choke — `guillotine-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Guillotine Choke".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White is on their back with closed guard, ankles crossed behind Blue's back. Blue's head is tucked under White's right armpit. White's right forearm runs under Blue's throat, White's hands are clasped, and White's right elbow is pulled tight to White's side. White's hips push away from Blue.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 26. Omoplata — `omoplata`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Omoplata".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue is face down on knees and elbows. White sits up beside Blue's right shoulder, legs folded over Blue's shoulder so Blue's right arm is trapped under White's thigh, bent behind Blue's back. White's right hand holds Blue's far hip or belt; White leans forward slowly.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 27. Far-Side Armbar from Knee on Belly — `kob-far-side-armbar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Far-Side Armbar from Knee on Belly".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Finish of the transition from knee on belly. Blue lies on their back. White sits down close to Blue's far shoulder, perpendicular, one leg across Blue's face and one across Blue's chest, knees pinched around Blue's straight arm (the arm that was pushing), thumb up, hips lifting under Blue's elbow.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 28. Baseball-Bat Choke — `baseball-bat-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Baseball-Bat Choke".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies flat on their back. White is in knee on belly on Blue's right side, with both hands in Blue's near collar: one thumb-in, the other right beside it, like holding a baseball bat. White is stepping around toward Blue's head, turning so White's forearms twist across Blue's neck.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 29. Inner Thigh Void — `uchi-mata-sukashi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Inner Thigh Void" (Uchi Mata Sukashi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue has turned in for uchi-mata, back to White's chest, and Blue's right leg is sweeping high between White's legs, but White has slid the attacked leg back and away, so Blue's leg sweeps empty air. White stands upright, hands turning Blue forward over the gap. Blue pitches forward off balance.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 30. Large Outer Reap Counter — `osoto-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Large Outer Reap Counter" (Osoto Gaeshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue attacks osoto-gari: Blue's right leg is behind White's right leg. White stays upright, pulls Blue's chest in tight, and White's right leg reaps back against Blue's leg, turning the reap back onto Blue. Blue is now the one falling backward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 31. Swallow Counter — `tsubame-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Swallow Counter" (Tsubame Gaeshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue's left foot is sweeping at White's right ankle (a de-ashi-harai). White has lifted the right foot just over Blue's sweep and is bringing the sole down onto the outside of Blue's sweeping foot, sweeping it on in the same direction. Blue's hands are turning and Blue tips sideways.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 32. Small Inner Reap Counter — `kouchi-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Small Inner Reap Counter" (Kouchi Gaeshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue's right foot is reaping inside White's right heel (kouchi-gari), but White has lifted the attacked foot so Blue's reaping foot is in the air. White turns the body and pulls with the hands, throwing Blue toward the side of Blue's reaping leg.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 33. Large Inner Reap Counter — `ouchi-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Large Inner Reap Counter" (Ouchi Gaeshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue's right leg is hooked inside White's left leg (ouchi-gari). White has let the hooked leg rise with Blue's reap and is turning the hips and pulling Blue forward with the hands. Blue is on one leg, falling.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 34. Sweeping Hip Counter — `harai-goshi-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Sweeping Hip Counter" (Harai Goshi Gaeshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue has turned in for harai-goshi, Blue's right leg rising to sweep. White's hips are lowered behind Blue, and White's leg reaps Blue's standing left leg from behind while White's hands pull Blue back. Blue falls backward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 35. Rear Hip Throw — `ushiro-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Rear Hip Throw" (Ushiro Goshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue has turned in for a hip throw, back to White's front. White has sunk the hips below Blue's, wrapped both arms around Blue's waist, and lifted Blue straight up off the mat. Blue is in the air in front of White, about to be dropped backward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 36. Changing Hip Throw — `utsuri-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Changing Hip Throw" (Utsuri Goshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue is lifted in the air in front of White (as in ushiro-goshi). While Blue is airborne, White's hips have stepped across in front of Blue's hips, so Blue is now landing over White's hip into a forward hip throw.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 37. Leg Wheel — `ashi-guruma`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Leg Wheel" (Ashi Guruma).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has turned in front of Blue. White's right leg is straight and placed across the front of Blue's right knee (higher than tai-otoshi). White's hands wheel Blue forward over the blocking leg; Blue pitches forward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 38. Small Outer Hook — `kosoto-gake`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Small Outer Hook" (Kosoto Gake).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue steps back, all weight on the right heel. White follows close and hooks the back of Blue's right heel with the sole of White's left foot, while White's hands and chest drive Blue backward over the hooked heel.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 39. Corner Reversal — `sumi-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Corner Reversal" (Sumi Gaeshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue is squatting low and square. White has sat down close to White's own heel and is rolling back, White's right instep behind Blue's left knee/inner thigh, hands pulling Blue forward. Blue is lifted over White's shoulder.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 40. Scarf Hold — `kesa-gatame`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Scarf Hold" (Kesa Gatame).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies flat on their back. White sits on the mat beside Blue's right side, facing Blue's head, White's right hip against Blue's ribs. White's right arm wraps around Blue's neck, White's left arm clamps Blue's right arm under White's armpit. White's legs spread wide: right leg forward bent, left leg back. White's chest presses Blue's chest.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 41. North-South — `north-south`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "North-South".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies flat on their back. White lies on top head-to-toe: White's chest on Blue's chest, White's head toward Blue's belly, White's knees on the mat beyond Blue's head. White's arms are tight to Blue's sides, elbows blocking Blue's arms.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 42. Side-Control Americana — `side-control-americana`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side-Control Americana".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies on their back, White in side control on Blue's right side, chest across Blue. Blue's far (left) arm is bent at 90 degrees, back of the hand flat on the mat beside Blue's head, palm up, forming an L that points toward Blue's head. White's left hand pins Blue's left wrist to the mat; White's right arm threads under Blue's left upper arm and grips White's own left wrist (figure-four). White lifts Blue's elbow slightly.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 43. Side-Control Kimura — `side-control-kimura`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side-Control Kimura".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies on their back, White in side control. Blue's near arm is bent with the hand pointing DOWN toward Blue's hips, rotated behind Blue's back. White's hand grips Blue's wrist; White's other arm reaches over and under Blue's upper arm to grip White's own wrist (figure-four). White rotates Blue's hand away from Blue's body behind the back.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 44. Side-Control Straight Armbar — `side-control-straight-armbar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side-Control Straight Armbar".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies on their back, White in side control. Blue's near arm is straight, palm up, held against White's chest or thigh. White pins Blue's wrist and applies pressure just above Blue's elbow with White's forearm or knee so the elbow joint bends backward slightly.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 45. Mounted Armbar — `mounted-armbar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Mounted Armbar".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: From mount, White has swung the left leg over Blue's face and is sitting low beside Blue's right shoulder, about to fall back. White hugs Blue's straight right arm to White's chest, thumb up; White's knees pinch Blue's arm.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 46. Americana from Mount — `americana-from-mount`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Americana from Mount".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in mount on Blue. Blue's right arm is bent at 90 degrees with the back of the hand pinned flat to the mat beside Blue's head, palm up. White's left hand pins Blue's right wrist; White's right arm threads under Blue's right upper arm and grips White's own left wrist (figure-four). White's chest is low over Blue.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 47. Ezekiel Choke — `ezekiel-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Ezekiel Choke".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in mount on Blue, leaning forward. White's right hand is inside White's own left sleeve; White's left forearm lies across the front of Blue's neck; White's right hand reaches behind Blue's head. White's chest is low.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 48. Cross-Collar Choke from Mount — `cross-collar-choke-from-mount`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Cross-Collar Choke from Mount".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in mount on Blue, leaning forward. White's right hand grips deep inside Blue's left collar (thumb in), White's left hand grips deep inside Blue's right collar, forearms crossing in an X in front of Blue's neck. White's elbows close toward the mat.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 49. Kesa Leg Americana — `kesa-leg-americana`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kesa Leg Americana".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in kesa gatame on Blue's right side. Blue's right arm is bent at the elbow and hooked behind White's right knee (White's bottom leg). White's leg clamps the arm while White leans back, rotating Blue's shoulder.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 50. Kesa Leg Straight Armbar — `kesa-leg-straight-armbar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kesa Leg Straight Armbar".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in kesa gatame on Blue's right side. Blue's right arm is straight, palm up, lying across White's thighs. White's legs trap the arm, one above and one below the elbow, bending it backward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 51. Kesa Head-and-Arm Choke — `kesa-head-and-arm-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kesa Head-and-Arm Choke".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies on their back. Blue's right arm is pushed up beside Blue's own head, trapped against Blue's neck by White's shoulder and head. White's arms encircle Blue's head and arm. White walks belly-down beside Blue, chest heavy.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 52. Kesa Kneebar — `kesa-kneebar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kesa Kneebar".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue has rolled onto their side. White holds Blue's right leg straight, with Blue's knee against White's hips. White lies on their side, legs pinching Blue's thigh, arms hugging Blue's ankle to White's chest, hips extending.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 53. North-South Triangle — `north-south-triangle`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "North-South Triangle".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White lies in north-south over Blue's head, then has wrapped both of White's legs around Blue's neck and one arm in a leg triangle from the top. White's chest is on Blue's lower torso, White's hands grip Blue's legs or belt. White stretches long away from Blue's head.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 54. North-South Choke — `north-south-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "North-South Choke".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in north-south on Blue, chest on chest. White's right arm is slid deep under Blue's head, biceps against one side of Blue's neck, White's lat covering the other side. White's hips drop low, pressure toward Blue's head.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 55. Kimura from Turtle — `kimura-from-turtle`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kimura from Turtle".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue is turtled on knees and elbows. White is on top at Blue's side, chest on Blue's back. White's right arm reaches under Blue's near arm and grips White's left wrist, which holds Blue's wrist (figure-four). White's weight presses Blue's shoulder down.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 56. Circle Throw — `tomoe-nage`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Circle Throw" (Tomoe Nage).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has dropped onto their back under Blue. White's right foot sole is pressed into Blue's belly at the belt; White's hands pull Blue's lapel and sleeve. Blue is pulled forward over White's head, Blue's feet leaving the mat.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 57. Inner Thigh Throw — `uchi-mata`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Inner Thigh Throw" (Uchi Mata).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has turned in with White's back to Blue's chest, standing on the left leg with the knee bent. White's right leg swings up and back between Blue's legs, lifting Blue's inner left thigh. Blue is lifted onto tiptoe and rotating forward over White.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 58. Sweeping Hip Throw — `harai-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Sweeping Hip Throw" (Harai Goshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has turned in with White's right hip across the front of Blue's hips, back to Blue's chest. White's right leg is straight, sweeping back against the front/outside of Blue's right thigh. Blue is lifted over White's hip and swept off both feet.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 59. Body Drop — `tai-otoshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Body Drop" (Tai Otoshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has turned in front of Blue without hip contact. White's right leg extends across the outside of Blue's right shin, foot planted, as a block. White's left knee is bent. White's hands steer Blue forward and down over the extended leg.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 60. Lifting Pulling Hip — `tsurikomi-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Lifting Pulling Hip" (Tsurikomi Goshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has dropped low, knees bent, hips BELOW Blue's belt and against Blue's front. White's right hand on Blue's lapel lifts up; White's left hand pulls Blue's sleeve. Blue is loaded over White's hips, rising onto tiptoe.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 61. Following Foot Sweep — `okuriashi-harai`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Following Foot Sweep" (Okuriashi Harai).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Both are moving sideways. White sweeps with the sole of the left foot against the outside of Blue's trailing right ankle, pushing it into Blue's leading left foot. Both of Blue's feet are lifted together off the mat; White's hands lift and guide Blue over.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 62. Hip Wheel — `koshi-guruma`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Hip Wheel" (Koshi Guruma).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has turned in with the right arm wrapped around Blue's neck. White's hips are thrust well past Blue's hips (deeper than o-goshi). Blue is wheeling over White's hip, Blue's legs swinging up.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 63. Forward Foot Sweep — `deashi-harai`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Forward Foot Sweep" (Deashi Harai).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue is stepping forward with the right foot. Just before that foot takes weight, White sweeps it with the sole of the left foot, ankle hooked and toes pointing down, at Blue's ankle. Blue's foot is swept forward-sideways off the mat; White's hands pull Blue over the sweep.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 64. Small Outside Reap — `kosoto-gari`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Small Outside Reap" (Kosoto Gari).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has stepped close to Blue's right side. White's left foot reaps the back of Blue's right heel from the outside, pulling it forward. White's hands push Blue back and down over that heel. Blue is falling backward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 65. Small Inner Reap — `kouchi-gari`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Small Inner Reap" (Kouchi Gari).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White steps in close. White's right foot sole reaps the inside-back of Blue's right heel, sliding it forward. Blue is falling backward, weight on that heel.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 66. Knee Wheel — `hiza-guruma`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Knee Wheel" (Hiza Guruma).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue steps forward with the right leg. White's left sole blocks the front of Blue's right knee, just below the kneecap. White's hands rotate Blue like turning a steering wheel, wheeling Blue over the blocked knee.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 67. Lifting Pulling Ankle Block — `sasae-tsurikomi-ashi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Lifting Pulling Ankle Block" (Sasae Tsurikomi Ashi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue is stepping forward. White's left sole blocks the front of Blue's right ankle. White leans back slightly, hands lifting and rotating Blue forward over the blocked ankle.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 68. Floating Hip — `uki-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Floating Hip" (Uki Goshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White's right arm wraps around Blue's waist/back; White's hip is shallowly in front of Blue's hips, lightly brushing. Blue is floating around White's hip, rotating forward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 69. Large Outer Reaping — `osoto-gari`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Large Outer Reaping" (Osoto Gari).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has stepped the left foot beside Blue's right foot and is chest-to-chest. White's right leg swings back, reaping the back of Blue's right thigh with the back of White's thigh. Blue is falling backward, Blue's right leg lifted.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 70. Major Hip Throw — `o-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Major Hip Throw" (O Goshi).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has turned in, back to Blue's chest, White's right arm wrapped around Blue's back at the belt, White's hips fully below and across Blue's hips. Blue is lifted off both feet, rolling over White's hips.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 71. Big Inner Reaping — `ouchi-gari`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Big Inner Reaping" (Ouchi Gari).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has stepped in close between Blue's legs. White's right calf hooks the inside of Blue's left calf and reaps it outward. White's hands drive Blue backward. Blue is falling backward with the left leg lifting.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 72. Two Arm Shoulder Throw — `seoi-nage`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Two Arm Shoulder Throw" (Seoi Nage).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White has turned in with back to Blue's chest, White's knees bent low. White's right elbow is tucked under Blue's right armpit; both hands grip Blue's lapel and sleeve. Blue is loaded across White's back and shoulders, about to go over White's right shoulder.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 73. Mount — `mount`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Mount".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Blue lies flat on their back. White sits upright astride Blue's belly/lower ribs, knees on the mat high and tight to Blue's armpits, feet hooked lightly under Blue's thighs. White's hands rest on Blue's chest. Blue's elbows are tucked, hands pushing on White's hips.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 74. Super Chill Position — `super-chill-cross-side`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Super Chill Position" (Cross Side Control).
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in cross side on Blue: White's far arm underhooks Blue's far arm, White's hand rests by White's own face; White's knee is under Blue's near shoulder; White plucks Blue's near elbow tight to White's body; White's hips are angled toward Blue's legs.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 75. Paper Cutter Choke — `paper-cutter-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Paper Cutter Choke".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in side control. White's arm wraps around Blue's neck, fingers in Blue's far collar near the shoulder; White's elbow is kicked out and driven down toward the mat. Blue's chin is turned up.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 76. Cross Side Crucifix — `cross-side-crucifix`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Cross Side Crucifix".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in cross side; White steps a leg over Blue's near arm, trapping it between White's legs; White's chest stays on Blue.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 77. Cross Side Wrist Lock — `cross-side-wrist-lock`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Cross Side Wrist Lock".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in cross side; White isolates Blue's near wrist and folds it while the shoulder stays pinned.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 78. Cross Grip Mount Control — `cross-grip-mount-control`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Cross Grip Mount Control".
Two adult men: White (the one doing the technique) wears a WHITE gi with a black belt; Blue (the partner) wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: White in mount on Blue. White reaches across Blue's body, palm up, and grips Blue's far wrist (White's right hand on Blue's right wrist). White's other hand is posted by Blue's head.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```
