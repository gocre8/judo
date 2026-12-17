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

## Tried and rejected
- side-control: 4 text prompts (all drew mount), Royce Gracie restyle (ambiguous source), ViCoS 0802760 restyle (Geoffrey rejected).
- back-control try 1 (chat 924b948710505525): hooks unclear, one of White's legs missing.
- knee-on-belly try 1 (chat 9d8fbd40be27986b): White straddles Blue's hips; no shin across the belly. Retry: maybe restyle a ViCoS/CC photo.

## Queue (Geoffrey 2026-12-16: Gemini only for parallel/standing moves; no more photo restyles)
Prompts ready in `research/image-shots/batch/<id>.txt`. The Pro image quota ran out on 2026-12-16 at about 22:30 EST, at the first item (triangle-choke, chat 4c06479d2175a8d4: "image generation tool limit has been reached"). Nothing in this queue has been generated yet.
triangle-choke, guillotine-choke, guard-kimura, closed-guard-armbar, hip-bump-sweep, scissor-sweep, butterfly-sweep, americana-from-mount, ezekiel-choke, cross-collar-choke-from-mount, elbow-escape, upa-escape, rear-naked-choke, okuri-eri-jime, back-escape, ouchi-gaeshi, osoto-gaeshi, ashi-guruma, kouchi-gaeshi, kosoto-gake, tsubame-gaeshi, harai-goshi-gaeshi, utsuri-goshi, ushiro-goshi, sumi-gaeshi, uchi-mata-sukashi, seoi-otoshi

## Gemini notebook (2026-12-17)
All work is in the Gemini notebook "Judo/Jiujitsu app" on the Pro account (gemini.google.com/u/1/notebook/56fce9e6-f5ef-4834-b6e0-298018ab728f).
- Accepted chats moved there: BJJ Mount Illustration (65227cada22a5b35), Closed Guard Illustration (45141cbd21351533), BJJ Back Control Illustration (a3d5dc1a8b1f8335), BJJ Half Guard (22112fb079022d63).
- Next-batch chat "Judo Illustration Setup" (5a1b1b048fb07879): text-only style brief, no images yet. Continue the queue there once the quota resets; attach /moves/mount.png as the style reference with each prompt.
