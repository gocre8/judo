# Accepted move images (done-log)

Main session wires `imageSrc` from this table. Rows are appended by `save.py`.

| moveId | path | note |
|---|---|---|
| mount | /moves/mount.png | imageSrc already set (e97ef04). Gemini text prompt. White sits slightly low (hips, not ribs). |
| closed-guard | /moves/closed-guard.png | imageSrc already set (cc28f2b). Gemini text prompt. CHECK: one of White's hands is at Blue's neck, not the sleeve. |
| back-control | /moves/back-control.png | Gemini text prompt, try 2. CHECK: seatbelt clear, one hook visible between Blue's knees; White's 2nd foot hidden. |
| half-guard-bottom | /moves/half-guard-bottom.png | Gemini text prompt. CHECK: leg trap clear; which hands are whose on White's chest is unclear, White's frame arm not obvious. |
| triangle-choke | /moves/triangle-choke.png | Gemini Auto model, text prompt reworded as 'triangle position, controlled training' (choke wording was refused). CHECK: legs read more like ankles crossed high on Blue's back than a clear figure-four behind the knee; Blue's trapped right arm is hard to see. |
| guillotine-choke | /moves/guillotine-choke.png | Gemini Auto, 'controlled training' wording. CHECK: Blue's left arm is hidden behind the bodies; White's hands clasped at Blue's head, elbow-to-side not obvious. |
| butterfly-sweep | /moves/butterfly-sweep.png | Gemini Auto, chat 4415b55132eb45a5, try 1 plus one 'fix the hook' edit. CHECK: only one of White's legs is visible, so the hooking leg under Blue's thigh is implied, not shown; Blue's right leg is lifted and Blue is tipping over White's left shoulder. |
| seoi-otoshi | /moves/seoi-otoshi.png | Gemini Auto, chat 2a269e02a2f42fb2, first try. CHECK: White's grips (lapel + sleeve) are hard to read; White's right elbow under Blue's armpit not clearly visible. |
| ushiro-goshi | /moves/ushiro-goshi.png | Gemini Auto, chat 2a269e02a2f42fb2, first try. CHECK: Blue looks seated in the air rather than upright; White's lift reads mostly from the bent knees. |
| utsuri-goshi | /moves/utsuri-goshi.png | Gemini Auto, chat 0a7e1c428c273ec5, first try. CHECK: reads like a plain forward hip throw (o-goshi); the lift-then-switch of utsuri-goshi can't show in one frame. |
| harai-goshi-gaeshi | /moves/harai-goshi-gaeshi.png | Gemini Auto, chat 0a7e1c428c273ec5, first try. CHECK: only one of White's hands is visible (on Blue's shoulder); White stands on one foot, which reads as a reap but may look unstable. |
| osoto-gaeshi | /moves/osoto-gaeshi.png | Gemini Auto, chat 0a7e1c428c273ec5, first try. CHECK: legs are tangled; Blue tips backward on one foot with White upright, but whose leg is reaping whose is not obvious. Lowest-confidence accept of the batch. |
| upa-escape | /moves/upa-escape.png | Gemini Auto, chat 50304aa0182da1f1, first try, colours swapped in the prompt (Blue on top). CHECK: White's foot blocking Blue's right foot is not visible; Blue tips forward over White's head more than sideways. |

## Tried and rejected
- side-control: 4 text prompts (all drew mount), Royce Gracie restyle (ambiguous source), ViCoS 0802760 restyle (Geoffrey rejected).
- back-control try 1 (chat 924b948710505525): hooks unclear, one of White's legs missing.
- knee-on-belly try 1 (chat 9d8fbd40be27986b): White straddles Blue's hips; no shin across the belly. Retry: maybe restyle a ViCoS/CC photo.

- 2026-12-17 batch (Auto model; chats 5a1b1b048fb07879, 5fea4595cc90f8e2). Gemini draws guard-bottom attacks/sweeps as a generic closed guard with a wrist or collar grip:
  - hip-bump-sweep: 2 tries; drew the seated setup, no hip lift, Blue never tipping.
  - guard-kimura: 2 tries; White flat holding a wrist, no figure-four over the shoulder.
  - closed-guard-armbar: try 1 refused; try 2 a plain closed guard, White not perpendicular, legs not over the arm.
  - scissor-sweep: 2 tries; White flat on his back, no shin across the belly.
  - americana-from-mount: 2 tries (chat 32247238015ce3ad); White sits upright, Blue's arm across his own chest, no arm pinned beside the head, no figure-four.
  - cross-collar-choke-from-mount: 1 try (first send silently vanished, resent); same upright mount, no collar X, White not leaning in. Not retried: all 3 mount images copy the upright pose of the mount.png style reference.
  - ouchi-gaeshi: 2 tries (chat 2a269e02a2f42fb2; the edit turn silently vanished once, resent); both a static grip with legs crossed, nobody falling. Gemini draws judo counters as static grips.
  - sumi-gaeshi: try 1 refused (chat 2a269e02a2f42fb2); the reworded retry hung for hours with no reply.
  - rear-naked-choke: 2 tries (chat 7b91b9ee67e3e2fc, style ref back-control.png); White's arm stays across Blue's chest/collarbone, never around the neck.
  - okuri-eri-jime: 1 try (chat 7b91b9ee67e3e2fc); copied the RNC try's pose, arm across the collarbone, no collar V. Not retried (same pose bleed).
  - kosoto-gake: 2 tries (chat 411083560a953c8b); Blue falls backward but his leg flies forward between White's legs; no heel hook.
  - ashi-guruma: 2 tries (chat 411083560a953c8b); White's leg blocks Blue's ankle, not the knee; the edit came back nearly identical.
  - uchi-mata-sukashi: 1 try (chat 0a7e1c428c273ec5); Blue's leg is low, kicking back between White's legs; no high sweep through empty air.
  - kouchi-gaeshi: 2 sends (chat 565c8d3a7cf01507; first send got "tool call limit reached for this turn", not the daily quota); static grip, feet tangled, nobody lifting or falling.
  - tsubame-gaeshi: 1 try (same chat); near-copy of the kouchi-gaeshi image, no sole-on-foot sweep.
  - elbow-escape: 1 try (chat 50304aa0182da1f1, colours swapped so Blue is on top); White is on his side but no knee is sliding under Blue's leg, and Blue reads as kneeling beside him, not mounted.
  - back-escape: 1 try (same chat); Blue kneels behind with no leg hooks, so it isn't back control; White's two-hand arm peel is right.
  - ezekiel-choke: 1 try (same chat); upright mount, hand on the collar, no arm behind the head or sleeve grip (mount pose bleed again).

## Queue (Geoffrey 2026-12-16: Gemini only for parallel/standing moves; no more photo restyles)
Prompts ready in `research/image-shots/batch/<id>.txt`. The Pro image quota ran out on 2026-12-16 at about 22:30 EST, at the first item (triangle-choke, chat 4c06479d2175a8d4: "image generation tool limit has been reached"). Nothing in this queue has been generated yet.
triangle-choke, guillotine-choke, guard-kimura, closed-guard-armbar, hip-bump-sweep, scissor-sweep, butterfly-sweep, americana-from-mount, ezekiel-choke, cross-collar-choke-from-mount, elbow-escape, upa-escape, rear-naked-choke, okuri-eri-jime, back-escape, ouchi-gaeshi, osoto-gaeshi, ashi-guruma, kouchi-gaeshi, kosoto-gake, tsubame-gaeshi, harai-goshi-gaeshi, utsuri-goshi, ushiro-goshi, sumi-gaeshi, uchi-mata-sukashi, seoi-otoshi

## Gemini notebook (2026-12-17)
All work is in the Gemini notebook "Judo/Jiujitsu app" on the Pro account (gemini.google.com/u/1/notebook/56fce9e6-f5ef-4834-b6e0-298018ab728f).
- Accepted chats moved there: BJJ Mount Illustration (65227cada22a5b35), Closed Guard Illustration (45141cbd21351533), BJJ Back Control Illustration (a3d5dc1a8b1f8335), BJJ Half Guard (22112fb079022d63).
- Next-batch chat "Judo Illustration Setup" (5a1b1b048fb07879): text-only style brief, no images yet. Continue the queue there once the quota resets; attach /moves/mount.png as the style reference with each prompt.
