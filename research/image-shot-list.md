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
| 2 | `mount` | Mount | none (auto fallback mount.svg) | top: W, bottom: B | B lies flat on their back. W sits upright astride B's belly/lower ribs, knees on the mat high and tight to B's armpits, feet hooked lightly under B's thighs. W's hands are posted lightly on the mat beside B's head for base. B's elbows are tucked, hands framing on W's hips. | W's knees on the mat (not squatting on feet); W sits on ribs not hips. |
| 3 | `closed-guard` | Closed Guard | none (auto fallback closed-guard.svg) | bottom: W, top: B | W lies on their back with both legs wrapped around B's waist, ankles crossed behind B's back. B kneels upright between W's legs. W grips B's collar with one hand and B's sleeve at the wrist with the other, pulling B's posture forward and down. | Ankles crossed BEHIND B's back; B kneeling inside W's legs. |
| 4 | `back-control` | Back Control | none (auto fallback back-control.svg) | top/back: W, front: B | Both sit on the mat, facing the same direction, B in front. W's chest is glued to B's back. W's arms are in a seatbelt: one arm over B's shoulder, the other under B's opposite armpit, hands clasped on B's chest. W's legs hook inside B's thighs with heels at B's inner knees (hooks in). W's head is tight beside B's head on the side of the under-arm. | Hooks INSIDE B's thighs, feet not crossed; seatbelt = one over, one under. |
| 5 | `half-guard-bottom` | Half Guard Bottom | none (auto fallback half-guard.svg) | bottom: W, top: B | W lies on their side (not flat), facing B. B is on top, kneeling/posting over W. W's legs trap ONE of B's legs between W's knees (triangled at the shin/ankle). W has a deep underhook with the top arm under B's armpit, and the bottom arm frames against B's collarbone/neck. W's head is tucked low. | Exactly one of B's legs trapped; W on side, not flat. |
| 6 | `knee-on-belly` | Knee on Belly | none | top: W, bottom: B | B lies flat on their back. W is up on one knee: W's right shin lies diagonally across B's belly, knee near B's far hip, toes on the mat at B's near hip. W's other leg is extended out wide with the foot planted for balance. W grips B's far collar and near sleeve/belt, chest upright. | ONE knee on belly, other leg wide and posted; W's body upright, not lying down. |
| 7 | `kata-gatame` | Shoulder Hold (Kata Gatame) | none (auto fallback judo-newaza.svg) | top: W, bottom: B | B lies on their back. B's right arm is pushed straight up beside B's head so B's upper arm presses against the right side of B's own neck. W kneels at B's right side, chest low, and W's head presses B's trapped arm in against B's head; W's arms encircle B's head and trapped arm, hands clasped palm-to-palm. W's right knee is against B's side, W's left leg extended back wide for base. | B's OWN arm trapped against their neck inside W's arm circle; W's head on the outside of that arm. (Judo version: W stays on the trapped-arm side, about 70% confident; the BJJ arm-triangle finishes on the far side.) |
| 8 | `juji-gatame` | Cross Armlock (Ude-Hishigi-Juji-Gatame) | none (auto fallback judo-newaza.svg) | attacker: W, defender: B | Both lie on their backs, perpendicular, making a cross shape. W's hips are tight to B's shoulder. W's left leg lies across B's face/neck, W's right leg across B's chest, knees pinched together around B's straight right arm. W holds B's wrist against W's chest with B's thumb pointing up, and W's hips lift slightly under B's elbow. | B's thumb up; B's elbow above W's hips; W's legs over B's head and chest (not under). |
| 9 | `rear-naked-choke` | Rear Naked Choke | none (auto fallback back-control.svg) | back: W, front: B | Same seated back control as Back Control. W's right arm wraps around B's neck so the crook of W's elbow is under B's chin, centered on the throat; W's right hand grips W's own left biceps; W's left hand is behind B's head. W's chest stays on B's back with hooks in. | Elbow crook under chin (not forearm across windpipe); figure-four behind head. |
| 10 | `scissor-sweep` | Scissor Sweep | none (auto fallback closed-guard.svg) | bottom: W, top: B | B kneels in W's open guard. W is turned on their side toward B's left. W's top (right) shin lies horizontally across B's belly, knee near B's ribs. W's bottom (left) leg lies flat on the mat behind B's right knee. W grips B's collar with the right hand and B's right sleeve with the left, pulling B forward onto the shin. | One shin across belly, other leg low behind B's knee: a scissor shape. |
| 11 | `hip-bump-sweep` | Hip Bump Sweep | none (auto fallback closed-guard.svg) | bottom: W, top: B | B kneels upright in W's open guard. W has sat up tall on one elbow/hand (posted behind) with W's free arm reaching over B's right shoulder to wrap B's right arm. W's hips drive up and diagonally into B's chest so B is tipping backward over B's right side. | W sitting UP (not lying), hips lifted off the mat. |
| 12 | `triangle-choke` | Triangle Choke | none (auto fallback closed-guard.svg) | bottom: W, top: B | B kneels in W's guard with posture broken. W's left leg is over the back of B's neck, W's left ankle locked behind W's right knee (figure-four). B's right arm is inside the triangle across W's body; B's left arm is outside. W's hips are angled to the side and W's hands pull down on B's head. | One of B's arms INSIDE, one OUTSIDE; figure-four lock is ankle behind opposite knee. |
| 13 | `closed-guard-armbar` | Armbar from Guard | none (auto fallback closed-guard.svg) | bottom: W, top: B | B kneels in W's guard. W has pivoted perpendicular on their back; W's left leg is swung over B's face, W's right leg across B's back/shoulder line, knees pinching B's right arm. W holds B's right wrist to W's chest, thumb up, with B's elbow against W's hips. | W perpendicular to B; B's elbow at W's hips, thumb up. |
| 14 | `knee-cut-pass` | Knee Cut Pass | none (auto fallback half-guard.svg) | passer: W, guard: B | B lies on their back with legs in half guard. W is on top facing diagonally across: W's right knee slices across B's left thigh toward the mat on the far side, shin diagonal. W's left leg is posted wide behind. W's left arm underhooks B's far arm/head; W's right hand controls B's near collar or sleeve. W's chest is low. | W's knee cuts ACROSS B's thigh at a diagonal; W's chest low. |
| 15 | `leg-drag` | Leg Drag | none | passer: W, guard: B | B lies on their back. W stands/kneels beside B's hips. W has dragged both of B's legs across W's own body to W's right side, B's knees pointing away from W. W's right hip and thigh pin B's legs to the mat, W's left hand grips B's far collar or hip, and B's upper body faces partly away. | Both of B's legs stacked on one side of W's hip; B's hips turned away from W. |
| 16 | `side-control-triangle` | Side-Control Triangle | none (auto fallback side-control.svg) | top: W, bottom: B | B lies on their back. W has rotated toward B's head, almost north-south, legs swinging: W's left leg is over B's chest and W's right leg under B's head; B's near arm is trapped inside the leg lock. The figure-four is closing around B's neck and shoulder from the top. | Leg triangle locked from TOP side over B's neck and one arm. |
| 17 | `seoi-otoshi` | Shoulder Drop (Seoi Otoshi) | none (auto fallback standing.svg) | tori: W, uke: B | Standing throw. W has turned in with back against B's front and dropped onto both knees, low. W's right elbow is under B's right armpit, both hands gripping B's lapel and sleeve, pulling B forward and down over W's right shoulder. B is pitched forward on tiptoe, falling over W's back. | W on knees, back to B's front; B pitched forward, not backward. |
| 18 | `okuri-eri-jime` | Sliding Collar Choke (Okuri Eri Jime) | none (auto fallback judo-newaza.svg) | attacker: W (behind), defender: B | Both seated on the mat, W behind B. W's right hand reaches around B's neck and grips B's left collar high, near the ear; W's left hand slides under B's left armpit and grips B's right lapel low, pulling it down. The collar lines tighten across both sides of B's neck. | W BEHIND B; collar crosses the neck; high grip near B's ear. |
| 19 | `butterfly-sweep` | Butterfly Sweep | none (auto fallback half-guard.svg) | bottom: W, top: B | B kneels facing W. W sits up close, chest to B's chest. W's left foot is hooked inside B's right thigh (butterfly hook), W's right arm underhooks deeply under B's left armpit. W falls to W's left side while the hook lifts B's right leg up, tipping B over W's left shoulder. | Hook inside B's thigh lifting UP; W tipping to the side, not backward. |
| 20 | `upa-escape` | Upa Escape | none (auto fallback mount.svg) | bottom: W, top: B | B is in mount on W. W has trapped B's right arm against W's chest with both hands and blocked B's right foot with W's right foot. W bridges hard, hips high off the mat, rolling B over W's right shoulder line. B is tipping sideways. | Arm and SAME-SIDE foot trapped; bridge angled over the shoulder, not straight up. |
| 21 | `elbow-escape` | Elbow Escape | none (auto fallback mount.svg) | bottom: W, top: B | B is in mount on W. W has turned onto one side, elbows tight, and shrimped the hips away. W's bottom elbow touches W's bottom knee. W's knee is sliding inside B's leg, recovering half guard, while W's top hand frames on B's hip. | W on side, elbow-to-knee connection; knee sliding inside B's leg. |
| 22 | `side-control-hip-escape` | Side Control Hip Escape | none (auto fallback side-control.svg) | bottom: W, top: B | B is in side control on W. W has turned on their side facing B with forearm frames: one forearm against B's neck/collarbone, the other hand against B's hip. W's hips have shrimped away, opening space, and W's bottom knee is sliding into the gap between them. | Frames on neck and hip; W's knee inserting into the gap. |
| 23 | `back-escape` | Back Escape | none (auto fallback back-control.svg) | escaping: W (front), attacker: B (behind) | B has back control from behind with hooks in. W is defending: both of W's hands pull down B's choking arm at the wrist, and W has slid down so W's shoulders are on the mat on one side, W's head turned toward that side. W's hips are scooting over B's lower hook. | W's hands on the CHOKING arm; W's shoulders sliding to the mat. |
| 24 | `yoko-shiho-gatame` | Side Four-Quarter Hold (Yoko Shiho Gatame) | none (auto fallback judo-newaza.svg) | top: W, bottom: B | B lies flat on their back. W lies chest-to-chest across B, perpendicular to B's body, knees on the mat tight against B's side, hips low. W's near (legs-side) arm passes between B's legs and grips B's belt or trousers; W's far arm passes under B's neck and grips B's collar. | W's arm BETWEEN B's legs; other arm under the neck; W perpendicular. |
| 25 | `guard-kimura` | Kimura from Guard | none (auto fallback closed-guard.svg) | bottom: W, top: B | W is on their back with the guard opened and hips shifted out to W's right side. B kneels, posting B's right hand on the mat. W's left hand grips B's right wrist; W's right arm reaches over B's right shoulder, under B's arm, and grips W's own left wrist (figure-four). B's arm is bent 90 degrees, rotating up toward B's head. | Figure-four: W grips own wrist; B's elbow bent 90 degrees. |
| 26 | `guillotine-choke` | Guillotine Choke | none (auto fallback closed-guard.svg) | bottom: W, top: B | W is on their back with closed guard, ankles crossed behind B's back. B's head is tucked under W's right armpit. W's right forearm runs under B's throat, W's hands are clasped, and W's right elbow is pulled tight to W's side. W's hips push away from B. | Forearm under the THROAT, B's head under W's armpit. |
| 27 | `omoplata` | Omoplata | none (auto fallback closed-guard.svg) | attacker: W, defender: B | B is face down on knees and elbows. W sits up beside B's right shoulder, legs folded over B's shoulder so B's right arm is trapped under W's thigh, bent behind B's back. W's right hand holds B's far hip or belt; W leans forward slowly. | B's arm trapped under W's LEGS, bent behind B's back; B face down. |
| 28 | `kob-far-side-armbar` | Far-Side Armbar from Knee on Belly | none | attacker: W, defender: B | Finish of the transition from knee on belly. B lies on their back. W sits down close to B's far shoulder, perpendicular, one leg across B's face and one across B's chest, knees pinched around B's straight arm (the arm that was pushing), thumb up, hips lifting under B's elbow. | Like juji-gatame: B's thumb up, elbow above W's hips. |
| 29 | `baseball-bat-choke` | Baseball-Bat Choke | none | top: W, bottom: B | B lies flat on their back. W is in knee on belly on B's right side, with both hands in B's near collar: one thumb-in, the other right beside it, like holding a baseball bat. W is stepping around toward B's head, turning so W's forearms twist across B's neck. | Both hands in the SAME collar side by side; W's knee on B's belly. |
| 30 | `uchi-mata-sukashi` | Inner Thigh Void (Uchi Mata Sukashi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B has turned in for uchi-mata, back to W's chest, and B's right leg is sweeping high between W's legs, but W has slid the attacked leg back and away, so B's leg sweeps empty air. W stands upright, hands turning B forward over the gap. B pitches forward off balance. | B's sweeping leg hits NOTHING; W upright, not lifted. |
| 31 | `osoto-gaeshi` | Large Outer Reap Counter (Osoto Gaeshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B attacks osoto-gari: B's right leg is behind W's right leg. W stays upright, pulls B's chest in tight, and W's right leg reaps back against B's leg, turning the reap back onto B. B is now the one falling backward. | B falling backward; W upright. Which leg W reaps: data says B's supporting leg; check with instructor (about 55% confident on exact leg). |
| 32 | `tsubame-gaeshi` | Swallow Counter (Tsubame Gaeshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B's left foot is sweeping at W's right ankle (a de-ashi-harai). W has lifted the right foot just over B's sweep and is bringing the sole down onto the outside of B's sweeping foot, sweeping it on in the same direction. B's hands are turning and B tips sideways. | W's foot ABOVE and onto B's sweeping foot. |
| 33 | `kouchi-gaeshi` | Small Inner Reap Counter (Kouchi Gaeshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B's right foot is reaping inside W's right heel (kouchi-gari), but W has lifted the attacked foot so B's reaping foot is in the air. W turns the body and pulls with the hands, throwing B toward the side of B's reaping leg. | B on ONE leg with the reaping foot in the air; W turned. |
| 34 | `ouchi-gaeshi` | Large Inner Reap Counter (Ouchi Gaeshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B's right leg is hooked inside W's left leg (ouchi-gari). W has let the hooked leg rise with B's reap and is turning the hips and pulling B forward with the hands. B is on one leg, falling. | W's hooked leg is RAISED, not planted. |
| 35 | `harai-goshi-gaeshi` | Sweeping Hip Counter (Harai Goshi Gaeshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B has turned in for harai-goshi, B's right leg rising to sweep. W's hips are lowered behind B, and W's leg reaps B's standing left leg from behind while W's hands pull B back. B falls backward. | W reaps B's STANDING leg from behind; W's hips low. |
| 36 | `ushiro-goshi` | Rear Hip Throw (Ushiro Goshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B has turned in for a hip throw, back to W's front. W has sunk the hips below B's, wrapped both arms around B's waist, and lifted B straight up off the mat. B is in the air in front of W, about to be dropped backward. | B lifted, back to W's chest; W lifts with the hips, back straight. |
| 37 | `utsuri-goshi` | Changing Hip Throw (Utsuri Goshi) | none (auto fallback standing.svg) | countering: W, original attacker: B | B is lifted in the air in front of W (as in ushiro-goshi). While B is airborne, W's hips have stepped across in front of B's hips, so B is now landing over W's hip into a forward hip throw. | B airborne; W's hips switching IN FRONT of B's. |
| 38 | `ashi-guruma` | Leg Wheel (Ashi Guruma) | none (auto fallback standing.svg) | tori: W, uke: B | W has turned in front of B. W's right leg is straight and placed across the front of B's right knee (higher than tai-otoshi). W's hands wheel B forward over the blocking leg; B pitches forward. | Straight leg across the KNEE (higher than tai-otoshi). |
| 39 | `kosoto-gake` | Small Outer Hook (Kosoto Gake) | none (auto fallback standing.svg) | tori: W, uke: B | B steps back, all weight on the right heel. W follows close and hooks the back of B's right heel with the sole of W's left foot, while W's hands and chest drive B backward over the hooked heel. | HOOK (not sweep) at the heel; W's chest driving. |
| 40 | `sumi-gaeshi` | Corner Reversal (Sumi Gaeshi) | none (auto fallback standing.svg) | tori: W, uke: B | B is squatting low and square. W has sat down close to W's own heel and is rolling back, W's right instep behind B's left knee/inner thigh, hands pulling B forward. B is lifted over W's shoulder. | W sitting/rolling back; instep behind B's KNEE; B over the shoulder. |
| 41 | `kesa-gatame` | Scarf Hold (Kesa Gatame) | placeholder board `/branch-boards/kesa-gatame-board.svg` | top: W, bottom: B | B lies flat on their back. W sits on the mat beside B's right side, facing B's head, W's right hip against B's ribs. W's right arm wraps around B's neck, W's left arm clamps B's right arm under W's armpit. W's legs spread wide: right leg forward bent, left leg back. W's chest presses B's chest. | W SITS beside B (not on knees); B's arm clamped under W's armpit. |
| 42 | `north-south` | North-South | placeholder board `/branch-boards/north-south-board.svg` | top: W, bottom: B | B lies flat on their back. W lies on top head-to-toe: W's chest on B's chest, W's head toward B's belly, W's knees on the mat beyond B's head. W's arms are tight to B's sides, elbows blocking B's arms. | Bodies aligned head-to-toe in a straight line. |
| 43 | `side-control-americana` | Side-Control Americana | placeholder board `/branch-boards/side-control-arm-attacks.svg` | top: W, bottom: B | B lies on their back, W in side control on B's right side, chest across B. B's far (left) arm is bent at 90 degrees, back of the hand flat on the mat beside B's head, palm up, forming an L that points toward B's head. W's left hand pins B's left wrist to the mat; W's right arm threads under B's left upper arm and grips W's own left wrist (figure-four). W lifts B's elbow slightly. | B's hand points toward B's HEAD, palm up; W grips own wrist. NOTE: the app data says 'near arm'; the standard side-control americana attacks the FAR arm (about 85% confident). Geoffrey to confirm which one to draw. |
| 44 | `side-control-kimura` | Side-Control Kimura | placeholder board `/branch-boards/side-control-arm-attacks.svg` | top: W, bottom: B | B lies on their back, W in side control. B's near arm is bent with the hand pointing DOWN toward B's hips, rotated behind B's back. W's hand grips B's wrist; W's other arm reaches over and under B's upper arm to grip W's own wrist (figure-four). W rotates B's hand away from B's body behind the back. | B's hand points toward the HIPS (opposite of americana). |
| 45 | `side-control-straight-armbar` | Side-Control Straight Armbar | placeholder board `/branch-boards/side-control-arm-attacks.svg` | top: W, bottom: B | B lies on their back, W in side control. B's near arm is straight, palm up, held against W's chest or thigh. W pins B's wrist and applies pressure just above B's elbow with W's forearm or knee so the elbow joint bends backward slightly. | B's arm STRAIGHT; pressure at the elbow. |
| 46 | `mounted-armbar` | Mounted Armbar | placeholder board `/branch-boards/mount-attacks.svg` | attacker: W, defender: B | From mount, W has swung the left leg over B's face and is sitting low beside B's right shoulder, about to fall back. W hugs B's straight right arm to W's chest, thumb up; W's knees pinch B's arm. | W transitioning from mount; B's arm straight, thumb up. |
| 47 | `americana-from-mount` | Americana from Mount | placeholder board `/branch-boards/mount-attacks.svg` | top: W, bottom: B | W in mount on B. B's right arm is bent at 90 degrees with the back of the hand pinned flat to the mat beside B's head, palm up. W's left hand pins B's right wrist; W's right arm threads under B's right upper arm and grips W's own left wrist (figure-four). W's chest is low over B. | Same 'stop sign' L-shape as americana; W in mount. |
| 48 | `ezekiel-choke` | Ezekiel Choke | placeholder board `/branch-boards/mount-attacks.svg` | top: W, bottom: B | W in mount on B, leaning forward. W's right hand is inside W's own left sleeve; W's left forearm lies across the front of B's neck; W's right hand reaches behind B's head. W's chest is low. | Hand INSIDE own sleeve; forearm across neck. |
| 49 | `cross-collar-choke-from-mount` | Cross-Collar Choke from Mount | placeholder board `/branch-boards/mount-attacks.svg` | top: W, bottom: B | W in mount on B, leaning forward. W's right hand grips deep inside B's left collar (thumb in), W's left hand grips deep inside B's right collar, forearms crossing in an X in front of B's neck. W's elbows close toward the mat. | W's forearms make an X; thumbs in the collar. |
| 50 | `kesa-leg-americana` | Kesa Leg Americana | placeholder board `/branch-boards/kesa-gatame-board.svg` | top: W, bottom: B | W in kesa gatame on B's right side. B's right arm is bent at the elbow and hooked behind W's right knee (W's bottom leg). W's leg clamps the arm while W leans back, rotating B's shoulder. | B's arm trapped in the crook of W's LEG. |
| 51 | `kesa-leg-straight-armbar` | Kesa Leg Straight Armbar | placeholder board `/branch-boards/kesa-gatame-board.svg` | top: W, bottom: B | W in kesa gatame on B's right side. B's right arm is straight, palm up, lying across W's thighs. W's legs trap the arm, one above and one below the elbow, bending it backward. | B's arm STRAIGHT across W's thighs. |
| 52 | `kesa-head-and-arm-choke` | Kesa Head-and-Arm Choke | placeholder board `/branch-boards/kesa-gatame-board.svg` | top: W, bottom: B | B lies on their back. B's right arm is pushed up beside B's own head, trapped against B's neck by W's shoulder and head. W's arms encircle B's head and arm. W walks belly-down beside B, chest heavy. | B's own arm trapped against B's neck; W belly-down. |
| 53 | `kesa-kneebar` | Kesa Kneebar | placeholder board `/branch-boards/kesa-gatame-board.svg` | attacker: W, defender: B | B has rolled onto their side. W holds B's right leg straight, with B's knee against W's hips. W lies on their side, legs pinching B's thigh, arms hugging B's ankle to W's chest, hips extending. | B's knee at W's hips; B's leg straight. |
| 54 | `north-south-triangle` | North-South Triangle | placeholder board `/branch-boards/north-south-board.svg` | top: W, bottom: B | W lies in north-south over B's head, then has wrapped both of W's legs around B's neck and one arm in a leg triangle from the top. W's chest is on B's lower torso, W's hands grip B's legs or belt. W stretches long away from B's head. | Triangle from north-south; W reaching toward B's legs. |
| 55 | `north-south-choke` | North-South Choke | placeholder board `/branch-boards/north-south-board.svg` | top: W, bottom: B | W in north-south on B, chest on chest. W's right arm is slid deep under B's head, biceps against one side of B's neck, W's lat covering the other side. W's hips drop low, pressure toward B's head. | Biceps (not forearm) at the neck; north-south alignment. |
| 56 | `kimura-from-turtle` | Kimura from Turtle | placeholder board `/branch-boards/turtle-kimura-board.svg` | top: W, bottom: B | B is turtled on knees and elbows. W is on top at B's side, chest on B's back. W's right arm reaches under B's near arm and grips W's left wrist, which holds B's wrist (figure-four). W's weight presses B's shoulder down. | B on knees and elbows; figure-four on B's near arm. |

### P3 — redo labelled Judo throw

| # | id | Move | Current image | Roles | Moment to depict | Check on the result |
|---|---|---|---|---|---|---|
| 57 | `tomoe-nage` | Circle Throw (Tomoe Nage) | dedicated `/throws/tomoe-nage.png` | tori: W, uke: B | W has dropped onto their back under B. W's right foot sole is pressed into B's belly at the belt; W's hands pull B's lapel and sleeve. B is pulled forward over W's head, B's feet leaving the mat. | Foot at the belt line (not chest/groin); B arcs OVER W's head. |
| 58 | `uchi-mata` | Inner Thigh Throw (Uchi Mata) | dedicated `/throws/uchi-mata.png` | tori: W, uke: B | W has turned in with W's back to B's chest, standing on the left leg with the knee bent. W's right leg swings up and back between B's legs, lifting B's inner left thigh. B is lifted onto tiptoe and rotating forward over W. | Reaping leg rises BETWEEN B's legs against the inner thigh. |
| 59 | `harai-goshi` | Sweeping Hip Throw (Harai Goshi) | dedicated `/throws/harai-goshi.png` | tori: W, uke: B | W has turned in with W's right hip across the front of B's hips, back to B's chest. W's right leg is straight, sweeping back against the front/outside of B's right thigh. B is lifted over W's hip and swept off both feet. | W's leg straight, sweeping B's right thigh from the FRONT-OUTSIDE. |
| 60 | `tai-otoshi` | Body Drop (Tai Otoshi) | dedicated `/throws/tai-otoshi.png` | tori: W, uke: B | W has turned in front of B without hip contact. W's right leg extends across the outside of B's right shin, foot planted, as a block. W's left knee is bent. W's hands steer B forward and down over the extended leg. | No hip contact; W's leg is a straight block below B's knee. |
| 61 | `tsurikomi-goshi` | Lifting Pulling Hip (Tsurikomi Goshi) | dedicated `/throws/tsurikomi-goshi.png` | tori: W, uke: B | W has dropped low, knees bent, hips BELOW B's belt and against B's front. W's right hand on B's lapel lifts up; W's left hand pulls B's sleeve. B is loaded over W's hips, rising onto tiptoe. | W's hips below B's belt; lapel hand lifting upward. |
| 62 | `okuriashi-harai` | Following Foot Sweep (Okuriashi Harai) | dedicated `/throws/okuriashi-harai.png` | tori: W, uke: B | Both are moving sideways. W sweeps with the sole of the left foot against the outside of B's trailing right ankle, pushing it into B's leading left foot. Both of B's feet are lifted together off the mat; W's hands lift and guide B over. | Both of B's feet swept TOGETHER, sideways. |
| 63 | `koshi-guruma` | Hip Wheel (Koshi Guruma) | dedicated `/throws/koshi-guruma.png` | tori: W, uke: B | W has turned in with the right arm wrapped around B's neck. W's hips are thrust well past B's hips (deeper than o-goshi). B is wheeling over W's hip, B's legs swinging up. | W's arm around the NECK; W's hips past B's hips. |
| 64 | `deashi-harai` | Forward Foot Sweep (Deashi Harai) | dedicated `/throws/deashi-harai.png` | tori: W, uke: B | B is stepping forward with the right foot. Just before that foot takes weight, W sweeps it with the sole of the left foot, ankle hooked and toes pointing down, at B's ankle. B's foot is swept forward-sideways off the mat; W's hands pull B over the sweep. | Sweep at the ANKLE with the sole, not a kick at the shin. |
| 65 | `kosoto-gari` | Small Outside Reap (Kosoto Gari) | dedicated `/throws/kosoto-gari.png` | tori: W, uke: B | W has stepped close to B's right side. W's left foot reaps the back of B's right heel from the outside, pulling it forward. W's hands push B back and down over that heel. B is falling backward. | Reap at the HEEL from outside-behind; B falls backward. |
| 66 | `kouchi-gari` | Small Inner Reap (Kouchi Gari) | dedicated `/throws/kouchi-gari.png` | tori: W, uke: B | W steps in close. W's right foot sole reaps the inside-back of B's right heel, sliding it forward. B is falling backward, weight on that heel. | Reap from the INSIDE at the heel. |
| 67 | `hiza-guruma` | Knee Wheel (Hiza Guruma) | dedicated `/throws/hiza-guruma.png` | tori: W, uke: B | B steps forward with the right leg. W's left sole blocks the front of B's right knee, just below the kneecap. W's hands rotate B like turning a steering wheel, wheeling B over the blocked knee. | Block at the KNEE (not ankle, not thigh). |
| 68 | `sasae-tsurikomi-ashi` | Lifting Pulling Ankle Block (Sasae Tsurikomi Ashi) | dedicated `/throws/sasae-tsurikomi-ashi.png` | tori: W, uke: B | B is stepping forward. W's left sole blocks the front of B's right ankle. W leans back slightly, hands lifting and rotating B forward over the blocked ankle. | Block at the ANKLE (lower than hiza guruma). |
| 69 | `uki-goshi` | Floating Hip (Uki Goshi) | dedicated `/throws/uki-goshi.png` | tori: W, uke: B | W's right arm wraps around B's waist/back; W's hip is shallowly in front of B's hips, lightly brushing. B is floating around W's hip, rotating forward. | Shallow hip, arm around waist; less hip than o-goshi. |
| 70 | `osoto-gari` | Large Outer Reaping (Osoto Gari) | dedicated `/throws/osoto-gari.png` | tori: W, uke: B | W has stepped the left foot beside B's right foot and is chest-to-chest. W's right leg swings back, reaping the back of B's right thigh with the back of W's thigh. B is falling backward, B's right leg lifted. | W chest-to-chest, reaping the BACK of B's thigh; B falls backward. |
| 71 | `o-goshi` | Major Hip Throw (O Goshi) | dedicated `/throws/o-goshi.png` | tori: W, uke: B | W has turned in, back to B's chest, W's right arm wrapped around B's back at the belt, W's hips fully below and across B's hips. B is lifted off both feet, rolling over W's hips. | Arm around the BACK (not the neck); hips fully across. |
| 72 | `ouchi-gari` | Big Inner Reaping (Ouchi Gari) | dedicated `/throws/ouchi-gari-v2.png` | tori: W, uke: B | W has stepped in close between B's legs. W's right calf hooks the inside of B's left calf and reaps it outward. W's hands drive B backward. B is falling backward with the left leg lifting. | W's leg reaps from INSIDE B's legs. |
| 73 | `seoi-nage` | Two Arm Shoulder Throw (Seoi Nage) | dedicated `/throws/seoi-nage-v2.png` | tori: W, uke: B | W has turned in with back to B's chest, W's knees bent low. W's right elbow is tucked under B's right armpit; both hands grip B's lapel and sleeve. B is loaded across W's back and shoulders, about to go over W's right shoulder. | W's elbow under B's armpit; B over the SHOULDER, not the hip. |

### P4 — existing dedicated (optional redo)

| # | id | Move | Current image | Roles | Moment to depict | Check on the result |
|---|---|---|---|---|---|---|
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
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies flat on their back. W is perpendicular across B's chest, chest-to-chest, on W's knees and toes with hips low. W's head-side arm wraps under B's head; W's other arm blocks B's near hip. W's near knee is jammed against B's near hip, W's other knee against B's near shoulder/ear. B's near elbow is pinned.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 2. Mount — `mount`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Mount".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies flat on their back. W sits upright astride B's belly/lower ribs, knees on the mat high and tight to B's armpits, feet hooked lightly under B's thighs. W's hands are posted lightly on the mat beside B's head for base. B's elbows are tucked, hands framing on W's hips.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 3. Closed Guard — `closed-guard`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Closed Guard".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W lies on their back with both legs wrapped around B's waist, ankles crossed behind B's back. B kneels upright between W's legs. W grips B's collar with one hand and B's sleeve at the wrist with the other, pulling B's posture forward and down.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 4. Back Control — `back-control`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Back Control".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Both sit on the mat, facing the same direction, B in front. W's chest is glued to B's back. W's arms are in a seatbelt: one arm over B's shoulder, the other under B's opposite armpit, hands clasped on B's chest. W's legs hook inside B's thighs with heels at B's inner knees (hooks in). W's head is tight beside B's head on the side of the under-arm.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 5. Half Guard Bottom — `half-guard-bottom`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Half Guard Bottom".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W lies on their side (not flat), facing B. B is on top, kneeling/posting over W. W's legs trap ONE of B's legs between W's knees (triangled at the shin/ankle). W has a deep underhook with the top arm under B's armpit, and the bottom arm frames against B's collarbone/neck. W's head is tucked low.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 6. Knee on Belly — `knee-on-belly`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Knee on Belly".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies flat on their back. W is up on one knee: W's right shin lies diagonally across B's belly, knee near B's far hip, toes on the mat at B's near hip. W's other leg is extended out wide with the foot planted for balance. W grips B's far collar and near sleeve/belt, chest upright.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 7. Shoulder Hold — `kata-gatame`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Shoulder Hold" (Kata Gatame).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies on their back. B's right arm is pushed straight up beside B's head so B's upper arm presses against the right side of B's own neck. W kneels at B's right side, chest low, and W's head presses B's trapped arm in against B's head; W's arms encircle B's head and trapped arm, hands clasped palm-to-palm. W's right knee is against B's side, W's left leg extended back wide for base.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 8. Cross Armlock — `juji-gatame`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Cross Armlock" (Ude-Hishigi-Juji-Gatame).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Both lie on their backs, perpendicular, making a cross shape. W's hips are tight to B's shoulder. W's left leg lies across B's face/neck, W's right leg across B's chest, knees pinched together around B's straight right arm. W holds B's wrist against W's chest with B's thumb pointing up, and W's hips lift slightly under B's elbow.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 9. Rear Naked Choke — `rear-naked-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Rear Naked Choke".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Same seated back control as Back Control. W's right arm wraps around B's neck so the crook of W's elbow is under B's chin, centered on the throat; W's right hand grips W's own left biceps; W's left hand is behind B's head. W's chest stays on B's back with hooks in.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 10. Scissor Sweep — `scissor-sweep`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Scissor Sweep".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B kneels in W's open guard. W is turned on their side toward B's left. W's top (right) shin lies horizontally across B's belly, knee near B's ribs. W's bottom (left) leg lies flat on the mat behind B's right knee. W grips B's collar with the right hand and B's right sleeve with the left, pulling B forward onto the shin.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 11. Hip Bump Sweep — `hip-bump-sweep`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Hip Bump Sweep".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B kneels upright in W's open guard. W has sat up tall on one elbow/hand (posted behind) with W's free arm reaching over B's right shoulder to wrap B's right arm. W's hips drive up and diagonally into B's chest so B is tipping backward over B's right side.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 12. Triangle Choke — `triangle-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Triangle Choke".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B kneels in W's guard with posture broken. W's left leg is over the back of B's neck, W's left ankle locked behind W's right knee (figure-four). B's right arm is inside the triangle across W's body; B's left arm is outside. W's hips are angled to the side and W's hands pull down on B's head.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 13. Armbar from Guard — `closed-guard-armbar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Armbar from Guard".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B kneels in W's guard. W has pivoted perpendicular on their back; W's left leg is swung over B's face, W's right leg across B's back/shoulder line, knees pinching B's right arm. W holds B's right wrist to W's chest, thumb up, with B's elbow against W's hips.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 14. Knee Cut Pass — `knee-cut-pass`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Knee Cut Pass".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies on their back with legs in half guard. W is on top facing diagonally across: W's right knee slices across B's left thigh toward the mat on the far side, shin diagonal. W's left leg is posted wide behind. W's left arm underhooks B's far arm/head; W's right hand controls B's near collar or sleeve. W's chest is low.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 15. Leg Drag — `leg-drag`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Leg Drag".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies on their back. W stands/kneels beside B's hips. W has dragged both of B's legs across W's own body to W's right side, B's knees pointing away from W. W's right hip and thigh pin B's legs to the mat, W's left hand grips B's far collar or hip, and B's upper body faces partly away.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 16. Side-Control Triangle — `side-control-triangle`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side-Control Triangle".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies on their back. W has rotated toward B's head, almost north-south, legs swinging: W's left leg is over B's chest and W's right leg under B's head; B's near arm is trapped inside the leg lock. The figure-four is closing around B's neck and shoulder from the top.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 17. Shoulder Drop — `seoi-otoshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Shoulder Drop" (Seoi Otoshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Standing throw. W has turned in with back against B's front and dropped onto both knees, low. W's right elbow is under B's right armpit, both hands gripping B's lapel and sleeve, pulling B forward and down over W's right shoulder. B is pitched forward on tiptoe, falling over W's back.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 18. Sliding Collar Choke — `okuri-eri-jime`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Sliding Collar Choke" (Okuri Eri Jime).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Both seated on the mat, W behind B. W's right hand reaches around B's neck and grips B's left collar high, near the ear; W's left hand slides under B's left armpit and grips B's right lapel low, pulling it down. The collar lines tighten across both sides of B's neck.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 19. Butterfly Sweep — `butterfly-sweep`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Butterfly Sweep".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B kneels facing W. W sits up close, chest to B's chest. W's left foot is hooked inside B's right thigh (butterfly hook), W's right arm underhooks deeply under B's left armpit. W falls to W's left side while the hook lifts B's right leg up, tipping B over W's left shoulder.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 20. Upa Escape — `upa-escape`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Upa Escape".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B is in mount on W. W has trapped B's right arm against W's chest with both hands and blocked B's right foot with W's right foot. W bridges hard, hips high off the mat, rolling B over W's right shoulder line. B is tipping sideways.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 21. Elbow Escape — `elbow-escape`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Elbow Escape".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B is in mount on W. W has turned onto one side, elbows tight, and shrimped the hips away. W's bottom elbow touches W's bottom knee. W's knee is sliding inside B's leg, recovering half guard, while W's top hand frames on B's hip.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 22. Side Control Hip Escape — `side-control-hip-escape`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side Control Hip Escape".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B is in side control on W. W has turned on their side facing B with forearm frames: one forearm against B's neck/collarbone, the other hand against B's hip. W's hips have shrimped away, opening space, and W's bottom knee is sliding into the gap between them.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 23. Back Escape — `back-escape`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Back Escape".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B has back control from behind with hooks in. W is defending: both of W's hands pull down B's choking arm at the wrist, and W has slid down so W's shoulders are on the mat on one side, W's head turned toward that side. W's hips are scooting over B's lower hook.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 24. Side Four-Quarter Hold — `yoko-shiho-gatame`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Side Four-Quarter Hold" (Yoko Shiho Gatame).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies flat on their back. W lies chest-to-chest across B, perpendicular to B's body, knees on the mat tight against B's side, hips low. W's near (legs-side) arm passes between B's legs and grips B's belt or trousers; W's far arm passes under B's neck and grips B's collar.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 25. Kimura from Guard — `guard-kimura`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kimura from Guard".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W is on their back with the guard opened and hips shifted out to W's right side. B kneels, posting B's right hand on the mat. W's left hand grips B's right wrist; W's right arm reaches over B's right shoulder, under B's arm, and grips W's own left wrist (figure-four). B's arm is bent 90 degrees, rotating up toward B's head.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 26. Guillotine Choke — `guillotine-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Guillotine Choke".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W is on their back with closed guard, ankles crossed behind B's back. B's head is tucked under W's right armpit. W's right forearm runs under B's throat, W's hands are clasped, and W's right elbow is pulled tight to W's side. W's hips push away from B.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 27. Omoplata — `omoplata`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Omoplata".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B is face down on knees and elbows. W sits up beside B's right shoulder, legs folded over B's shoulder so B's right arm is trapped under W's thigh, bent behind B's back. W's right hand holds B's far hip or belt; W leans forward slowly.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 28. Far-Side Armbar from Knee on Belly — `kob-far-side-armbar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Far-Side Armbar from Knee on Belly".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Finish of the transition from knee on belly. B lies on their back. W sits down close to B's far shoulder, perpendicular, one leg across B's face and one across B's chest, knees pinched around B's straight arm (the arm that was pushing), thumb up, hips lifting under B's elbow.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 29. Baseball-Bat Choke — `baseball-bat-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Baseball-Bat Choke".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies flat on their back. W is in knee on belly on B's right side, with both hands in B's near collar: one thumb-in, the other right beside it, like holding a baseball bat. W is stepping around toward B's head, turning so W's forearms twist across B's neck.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 30. Inner Thigh Void — `uchi-mata-sukashi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Inner Thigh Void" (Uchi Mata Sukashi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B has turned in for uchi-mata, back to W's chest, and B's right leg is sweeping high between W's legs, but W has slid the attacked leg back and away, so B's leg sweeps empty air. W stands upright, hands turning B forward over the gap. B pitches forward off balance.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 31. Large Outer Reap Counter — `osoto-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Large Outer Reap Counter" (Osoto Gaeshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B attacks osoto-gari: B's right leg is behind W's right leg. W stays upright, pulls B's chest in tight, and W's right leg reaps back against B's leg, turning the reap back onto B. B is now the one falling backward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 32. Swallow Counter — `tsubame-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Swallow Counter" (Tsubame Gaeshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B's left foot is sweeping at W's right ankle (a de-ashi-harai). W has lifted the right foot just over B's sweep and is bringing the sole down onto the outside of B's sweeping foot, sweeping it on in the same direction. B's hands are turning and B tips sideways.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 33. Small Inner Reap Counter — `kouchi-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Small Inner Reap Counter" (Kouchi Gaeshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B's right foot is reaping inside W's right heel (kouchi-gari), but W has lifted the attacked foot so B's reaping foot is in the air. W turns the body and pulls with the hands, throwing B toward the side of B's reaping leg.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 34. Large Inner Reap Counter — `ouchi-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Large Inner Reap Counter" (Ouchi Gaeshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B's right leg is hooked inside W's left leg (ouchi-gari). W has let the hooked leg rise with B's reap and is turning the hips and pulling B forward with the hands. B is on one leg, falling.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 35. Sweeping Hip Counter — `harai-goshi-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Sweeping Hip Counter" (Harai Goshi Gaeshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B has turned in for harai-goshi, B's right leg rising to sweep. W's hips are lowered behind B, and W's leg reaps B's standing left leg from behind while W's hands pull B back. B falls backward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 36. Rear Hip Throw — `ushiro-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Rear Hip Throw" (Ushiro Goshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B has turned in for a hip throw, back to W's front. W has sunk the hips below B's, wrapped both arms around B's waist, and lifted B straight up off the mat. B is in the air in front of W, about to be dropped backward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 37. Changing Hip Throw — `utsuri-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Changing Hip Throw" (Utsuri Goshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B is lifted in the air in front of W (as in ushiro-goshi). While B is airborne, W's hips have stepped across in front of B's hips, so B is now landing over W's hip into a forward hip throw.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 38. Leg Wheel — `ashi-guruma`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Leg Wheel" (Ashi Guruma).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has turned in front of B. W's right leg is straight and placed across the front of B's right knee (higher than tai-otoshi). W's hands wheel B forward over the blocking leg; B pitches forward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 39. Small Outer Hook — `kosoto-gake`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Small Outer Hook" (Kosoto Gake).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B steps back, all weight on the right heel. W follows close and hooks the back of B's right heel with the sole of W's left foot, while W's hands and chest drive B backward over the hooked heel.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 40. Corner Reversal — `sumi-gaeshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Corner Reversal" (Sumi Gaeshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B is squatting low and square. W has sat down close to W's own heel and is rolling back, W's right instep behind B's left knee/inner thigh, hands pulling B forward. B is lifted over W's shoulder.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 41. Scarf Hold — `kesa-gatame`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Scarf Hold" (Kesa Gatame).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies flat on their back. W sits on the mat beside B's right side, facing B's head, W's right hip against B's ribs. W's right arm wraps around B's neck, W's left arm clamps B's right arm under W's armpit. W's legs spread wide: right leg forward bent, left leg back. W's chest presses B's chest.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 42. North-South — `north-south`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "North-South".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies flat on their back. W lies on top head-to-toe: W's chest on B's chest, W's head toward B's belly, W's knees on the mat beyond B's head. W's arms are tight to B's sides, elbows blocking B's arms.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 43. Side-Control Americana — `side-control-americana`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side-Control Americana".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies on their back, W in side control on B's right side, chest across B. B's far (left) arm is bent at 90 degrees, back of the hand flat on the mat beside B's head, palm up, forming an L that points toward B's head. W's left hand pins B's left wrist to the mat; W's right arm threads under B's left upper arm and grips W's own left wrist (figure-four). W lifts B's elbow slightly.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 44. Side-Control Kimura — `side-control-kimura`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side-Control Kimura".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies on their back, W in side control. B's near arm is bent with the hand pointing DOWN toward B's hips, rotated behind B's back. W's hand grips B's wrist; W's other arm reaches over and under B's upper arm to grip W's own wrist (figure-four). W rotates B's hand away from B's body behind the back.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 45. Side-Control Straight Armbar — `side-control-straight-armbar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Side-Control Straight Armbar".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies on their back, W in side control. B's near arm is straight, palm up, held against W's chest or thigh. W pins B's wrist and applies pressure just above B's elbow with W's forearm or knee so the elbow joint bends backward slightly.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 46. Mounted Armbar — `mounted-armbar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Mounted Armbar".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: From mount, W has swung the left leg over B's face and is sitting low beside B's right shoulder, about to fall back. W hugs B's straight right arm to W's chest, thumb up; W's knees pinch B's arm.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 47. Americana from Mount — `americana-from-mount`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Americana from Mount".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in mount on B. B's right arm is bent at 90 degrees with the back of the hand pinned flat to the mat beside B's head, palm up. W's left hand pins B's right wrist; W's right arm threads under B's right upper arm and grips W's own left wrist (figure-four). W's chest is low over B.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 48. Ezekiel Choke — `ezekiel-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Ezekiel Choke".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in mount on B, leaning forward. W's right hand is inside W's own left sleeve; W's left forearm lies across the front of B's neck; W's right hand reaches behind B's head. W's chest is low.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 49. Cross-Collar Choke from Mount — `cross-collar-choke-from-mount`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Cross-Collar Choke from Mount".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in mount on B, leaning forward. W's right hand grips deep inside B's left collar (thumb in), W's left hand grips deep inside B's right collar, forearms crossing in an X in front of B's neck. W's elbows close toward the mat.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 50. Kesa Leg Americana — `kesa-leg-americana`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kesa Leg Americana".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in kesa gatame on B's right side. B's right arm is bent at the elbow and hooked behind W's right knee (W's bottom leg). W's leg clamps the arm while W leans back, rotating B's shoulder.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 51. Kesa Leg Straight Armbar — `kesa-leg-straight-armbar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kesa Leg Straight Armbar".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in kesa gatame on B's right side. B's right arm is straight, palm up, lying across W's thighs. W's legs trap the arm, one above and one below the elbow, bending it backward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 52. Kesa Head-and-Arm Choke — `kesa-head-and-arm-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kesa Head-and-Arm Choke".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B lies on their back. B's right arm is pushed up beside B's own head, trapped against B's neck by W's shoulder and head. W's arms encircle B's head and arm. W walks belly-down beside B, chest heavy.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 53. Kesa Kneebar — `kesa-kneebar`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kesa Kneebar".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B has rolled onto their side. W holds B's right leg straight, with B's knee against W's hips. W lies on their side, legs pinching B's thigh, arms hugging B's ankle to W's chest, hips extending.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 54. North-South Triangle — `north-south-triangle`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "North-South Triangle".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W lies in north-south over B's head, then has wrapped both of W's legs around B's neck and one arm in a leg triangle from the top. W's chest is on B's lower torso, W's hands grip B's legs or belt. W stretches long away from B's head.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 55. North-South Choke — `north-south-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "North-South Choke".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in north-south on B, chest on chest. W's right arm is slid deep under B's head, biceps against one side of B's neck, W's lat covering the other side. W's hips drop low, pressure toward B's head.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 56. Kimura from Turtle — `kimura-from-turtle`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Kimura from Turtle".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B is turtled on knees and elbows. W is on top at B's side, chest on B's back. W's right arm reaches under B's near arm and grips W's left wrist, which holds B's wrist (figure-four). W's weight presses B's shoulder down.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 57. Circle Throw — `tomoe-nage`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Circle Throw" (Tomoe Nage).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has dropped onto their back under B. W's right foot sole is pressed into B's belly at the belt; W's hands pull B's lapel and sleeve. B is pulled forward over W's head, B's feet leaving the mat.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 58. Inner Thigh Throw — `uchi-mata`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Inner Thigh Throw" (Uchi Mata).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has turned in with W's back to B's chest, standing on the left leg with the knee bent. W's right leg swings up and back between B's legs, lifting B's inner left thigh. B is lifted onto tiptoe and rotating forward over W.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 59. Sweeping Hip Throw — `harai-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Sweeping Hip Throw" (Harai Goshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has turned in with W's right hip across the front of B's hips, back to B's chest. W's right leg is straight, sweeping back against the front/outside of B's right thigh. B is lifted over W's hip and swept off both feet.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 60. Body Drop — `tai-otoshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Body Drop" (Tai Otoshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has turned in front of B without hip contact. W's right leg extends across the outside of B's right shin, foot planted, as a block. W's left knee is bent. W's hands steer B forward and down over the extended leg.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 61. Lifting Pulling Hip — `tsurikomi-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Lifting Pulling Hip" (Tsurikomi Goshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has dropped low, knees bent, hips BELOW B's belt and against B's front. W's right hand on B's lapel lifts up; W's left hand pulls B's sleeve. B is loaded over W's hips, rising onto tiptoe.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 62. Following Foot Sweep — `okuriashi-harai`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Following Foot Sweep" (Okuriashi Harai).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: Both are moving sideways. W sweeps with the sole of the left foot against the outside of B's trailing right ankle, pushing it into B's leading left foot. Both of B's feet are lifted together off the mat; W's hands lift and guide B over.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 63. Hip Wheel — `koshi-guruma`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Hip Wheel" (Koshi Guruma).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has turned in with the right arm wrapped around B's neck. W's hips are thrust well past B's hips (deeper than o-goshi). B is wheeling over W's hip, B's legs swinging up.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 64. Forward Foot Sweep — `deashi-harai`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Forward Foot Sweep" (Deashi Harai).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B is stepping forward with the right foot. Just before that foot takes weight, W sweeps it with the sole of the left foot, ankle hooked and toes pointing down, at B's ankle. B's foot is swept forward-sideways off the mat; W's hands pull B over the sweep.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 65. Small Outside Reap — `kosoto-gari`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Small Outside Reap" (Kosoto Gari).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has stepped close to B's right side. W's left foot reaps the back of B's right heel from the outside, pulling it forward. W's hands push B back and down over that heel. B is falling backward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 66. Small Inner Reap — `kouchi-gari`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Small Inner Reap" (Kouchi Gari).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W steps in close. W's right foot sole reaps the inside-back of B's right heel, sliding it forward. B is falling backward, weight on that heel.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 67. Knee Wheel — `hiza-guruma`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Knee Wheel" (Hiza Guruma).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B steps forward with the right leg. W's left sole blocks the front of B's right knee, just below the kneecap. W's hands rotate B like turning a steering wheel, wheeling B over the blocked knee.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 68. Lifting Pulling Ankle Block — `sasae-tsurikomi-ashi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Lifting Pulling Ankle Block" (Sasae Tsurikomi Ashi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: B is stepping forward. W's left sole blocks the front of B's right ankle. W leans back slightly, hands lifting and rotating B forward over the blocked ankle.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 69. Floating Hip — `uki-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Floating Hip" (Uki Goshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W's right arm wraps around B's waist/back; W's hip is shallowly in front of B's hips, lightly brushing. B is floating around W's hip, rotating forward.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 70. Large Outer Reaping — `osoto-gari`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Large Outer Reaping" (Osoto Gari).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has stepped the left foot beside B's right foot and is chest-to-chest. W's right leg swings back, reaping the back of B's right thigh with the back of W's thigh. B is falling backward, B's right leg lifted.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 71. Major Hip Throw — `o-goshi`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Major Hip Throw" (O Goshi).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has turned in, back to B's chest, W's right arm wrapped around B's back at the belt, W's hips fully below and across B's hips. B is lifted off both feet, rolling over W's hips.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 72. Big Inner Reaping — `ouchi-gari`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Big Inner Reaping" (Ouchi Gari).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has stepped in close between B's legs. W's right calf hooks the inside of B's left calf and reaps it outward. W's hands drive B backward. B is falling backward with the left leg lifting.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 73. Two Arm Shoulder Throw — `seoi-nage`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional judo illustration of "Two Arm Shoulder Throw" (Seoi Nage).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W has turned in with back to B's chest, W's knees bent low. W's right elbow is tucked under B's right armpit; both hands grip B's lapel and sleeve. B is loaded across W's back and shoulders, about to go over W's right shoulder.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 74. Super Chill Position — `super-chill-cross-side`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Super Chill Position" (Cross Side Control).
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in cross side on B: W's far arm underhooks B's far arm, W's hand rests by W's own face; W's knee is under B's near shoulder; W plucks B's near elbow tight to W's body; W's hips are angled toward B's legs.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 75. Paper Cutter Choke — `paper-cutter-choke`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Paper Cutter Choke".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in side control. W's arm wraps around B's neck, fingers in B's far collar near the shoulder; W's elbow is kicked out and driven down toward the mat. B's chin is turned up.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 76. Cross Side Crucifix — `cross-side-crucifix`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Cross Side Crucifix".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in cross side; W steps a leg over B's near arm, trapping it between W's legs; W's chest stays on B.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 77. Cross Side Wrist Lock — `cross-side-wrist-lock`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Cross Side Wrist Lock".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in cross side; W isolates B's near wrist and folds it while the shoulder stays pinned.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```

### 78. Cross Grip Mount Control — `cross-grip-mount-control`

```text
Use the attached image ONLY as the style reference: same clean cartoon line art, black outlines, flat colors with soft shading, plain white mat and plain white background. Do not copy its pose.

Draw a new instructional Brazilian jiu-jitsu illustration of "Cross Grip Mount Control".
Two adult athletes: the one doing the technique wears a WHITE gi with a black belt; the partner wears a BLUE gi with a black belt. Both barefoot, short hair, neutral calm faces, no blood, no pain expressions.
Exact moment to show: W in mount on B. W reaches across B's body, palm up, and grips B's far wrist (W's right hand on B's right wrist). W's other hand is posted by B's head.
Camera: side view at a slight downward angle, both full bodies in frame with a small margin, every hand and foot visible and anatomically correct (five fingers, two arms and two legs each).
Format: 16:9 landscape.
Do NOT include any text, letters, labels, arrows, numbers, logos, patches, watermarks, or signatures.
```
