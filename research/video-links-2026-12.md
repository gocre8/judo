# Short technique videos for all 78 moves (research, 2026-12)

*Research only; `data/` is unchanged. Checked 2026-12-16. For Geoffrey's review; the main session will add the approved links to the cards.*

## Summary

- **77 of 78 moves have a verified short video.** One has no good match: `cross-grip-mount-control`. I left it empty rather than pad it.
- **Existing videos:** 35 moves already had one.
  - 26 are fine and kept.
  - **2 are wrong:**
    - `sasae-tsurikomi-ashi` points at the Kodokan **O-soto-gari** clip.
    - `kimura-from-turtle` shows bottom-turtle escapes. The app move is top attacking turtle.
  - **1 is mislabelled:** `osoto-gari` is a third-party re-upload, labelled "KODOKAN".
  - **3 shared clips are generic:** `kesa-leg-americana`, `kesa-leg-straight-armbar` and `kesa-kneebar` all use the same general kesa clip. They get a better source: one Stephan Kesting video with a chapter for each technique.
  - **3 are too long** to be the card's embed: `closed-guard` (9:24), `mounted-armbar` (16:03) and `north-south-choke` (20:39). For each, a short clip goes first and the long one stays as a second resource.
- **42 moves get a first video.**
  - All 14 judo moves are official KODOKAN clips (0:43–1:53).
  - The 28 BJJ moves come from established instructors or channels: Chewjitsu, Jean Jacques Machado, Roger Gracie TV, Stephan Kesting, BJJ Fanatics sample clips (Glover, Faria, Gordon Ryan), Lucas Lepri, Tarik BJJ, MMA Leech, Gold BJJ and others.
- **Length:** 73 of the 77 are 5:30 or under, and 48 are 3:00 or under. Four run longer:
  - `north-south-triangle` is 6:28. Nothing shorter turned up.
  - `kesa-head-and-arm-choke` is 5:49. It is kept; a shorter alternative (2:38) is in the table note.
  - `mounted-armbar` is 5:39 and `side-control` is 5:34.

### How each link was checked

1. **It opens and can be embedded.** I queried YouTube's oEmbed endpoint for every URL, which returns the title and channel. A video with embedding disabled fails this check: the Marcelo Garcia guillotine clip `DLrXGWLtOoU` came back "Unauthorized", so I used a different one.
2. **Length** comes from the watch page's `lengthSeconds`.
3. **Right technique:**
   - I matched each title against the move.
   - For 13 ambiguous ones I also read the video description. That turned up the Kesting chapter list.
   - **I did not watch the videos.** The match % reflects title + channel + description. Kodokan clips get 95% because the channel names each clip exactly. BJJ clips get 70–90%.
4. **Paywalled course pages are excluded.** Some clips are free samples from paid courses (BJJ Fanatics, Gordon Ryan); the YouTube clip itself is free. **Free only (Geoffrey, 2026-12-16):** every link in this file is free to watch on YouTube with no login or purchase.

### Two things the main session should know

- **The first `kind: "video"` resource is the one embedded**: `move.resources.find(...)` in `app/moves/[id]/page.tsx`. So the order of resources matters. That is why the "add-primary" items go *before* the existing video.
- **Start times now work (fixed 2026-12-16).** `getYouTubeEmbedUrl` in `app/moves/[id]/page.tsx` now reads `t=` or `start=` in any form (`66`, `66s`, `1m6s`) and adds `?start=N` to the embed URL. The three kesa chapter links therefore start at 1:06, 1:25 and 2:24. Checks: 7/7 URL cases pass, `tsc --noEmit` is clean, and existing embeds still render in the browser.

## Table (all 78 moves)

Status values:
- **keep**: the existing video stays.
- **replace**: swap out the existing video.
- **add-primary**: insert the new video before the existing one.
- **new**: the move has no video yet.
- **none**: no good match found.

| Move id | Status | Title | URL | Channel | Length | Match % | Note |
|---|---|---|---|---|---|---|---|
| `tomoe-nage` | keep | 巴投 / Tomoe-nage | https://www.youtube.com/watch?v=880WbHvHv6A | KODOKAN | 0:55 | 95% | Official Kodokan demo; title matches. |
| `uchi-mata` | keep | 内股 / Uchi-mata | https://www.youtube.com/watch?v=iUpSu5J-bgw | KODOKAN | 1:51 | 95% | Official Kodokan demo; title matches. |
| `harai-goshi` | keep | 払腰 / Harai-goshi | https://www.youtube.com/watch?v=qTo8HlAAkOo | KODOKAN | 1:12 | 95% | Official Kodokan demo; title matches. |
| `tai-otoshi` | keep | 体落 / Tai-otoshi | https://www.youtube.com/watch?v=4x6S3Q-Ktv8 | KODOKAN | 1:16 | 95% | Official Kodokan demo; title matches. |
| `tsurikomi-goshi` | keep | 釣込腰 / Tsurikomi-goshi | https://www.youtube.com/watch?v=McfzA0yRVt4 | KODOKAN | 1:28 | 95% | Official Kodokan demo; title matches. |
| `okuriashi-harai` | keep | 送足払 / Okuri-ashi-harai | https://www.youtube.com/watch?v=nw1ZdRjrdRI | KODOKAN | 1:58 | 95% | Official Kodokan demo; title matches. |
| `koshi-guruma` | keep | 腰車 / Koshi-guruma | https://www.youtube.com/watch?v=SU7Id6uVJ44 | KODOKAN | 1:10 | 95% | Official Kodokan demo; title matches. |
| `deashi-harai` | keep | 出足払 / De-ashi-harai | https://www.youtube.com/watch?v=4BUUvqxi_Kk | KODOKAN | 1:18 | 95% | Official Kodokan demo; title matches. |
| `kosoto-gari` | keep | 小外刈 / Ko-soto-gari | https://www.youtube.com/watch?v=jeQ541ScLB4 | KODOKAN | 0:57 | 95% | Official Kodokan demo; title matches. |
| `kouchi-gari` | keep | 小内刈 / Ko-uchi-gari | https://www.youtube.com/watch?v=3Jb3tZvr9Ng | KODOKAN | 1:32 | 95% | Official Kodokan demo; title matches. |
| `hiza-guruma` | keep | 膝車 / Hiza-guruma | https://www.youtube.com/watch?v=JPJx9-oAVns | KODOKAN | 1:26 | 95% | Official Kodokan demo; title matches. |
| `sasae-tsurikomi-ashi` | replace | 支釣込足 / Sasae-tsurikomi-ashi | https://www.youtube.com/watch?v=699i--pvYmE | KODOKAN | 1:14 | 95% | Existing link c-A_nP7mKAc is the Kodokan O-soto-gari clip, not sasae — wrong video. |
| `uki-goshi` | keep | 浮腰 / Uki-goshi | https://www.youtube.com/watch?v=bPKwtB4lyOQ | KODOKAN | 0:52 | 95% | Official Kodokan demo; title matches. |
| `osoto-gari` | replace | 大外刈 / O-soto-gari | https://www.youtube.com/watch?v=c-A_nP7mKAc | KODOKAN | 1:45 | 95% | Existing WnETpFEyDRw is labelled KODOKAN but is a third-party re-upload ("Online Martial Arts"); swap to the official Kodokan clip. |
| `o-goshi` | keep | 大腰 / O-goshi | https://www.youtube.com/watch?v=yhu1mfy2vJ4 | KODOKAN | 1:26 | 95% | Official Kodokan demo; title matches. |
| `ouchi-gari` | keep | 大内刈 / O-uchi-gari | https://www.youtube.com/watch?v=0itJFhV9pDQ | KODOKAN | 1:28 | 95% | Official Kodokan demo; title matches. |
| `seoi-nage` | keep | 背負投 / Seoi-nage | https://www.youtube.com/watch?v=zIq0xI0ogxk | KODOKAN | 1:20 | 95% | Official Kodokan demo; title matches. |
| `kesa-gatame` | keep | 袈裟固 /  Kesa-gatame | https://www.youtube.com/watch?v=NDaQuJOFBYk | KODOKAN | 0:57 | 95% | Official Kodokan demo; title matches. |
| `kata-gatame` | keep | 肩固 /  Kata-gatame | https://www.youtube.com/watch?v=zQR3IOXxO_Q | KODOKAN | 0:48 | 95% | Official Kodokan demo; title matches. |
| `juji-gatame` | keep | 腕挫十字固 /  Ude-hishigi-juji-gatame | https://www.youtube.com/watch?v=OWgSOlCuMXw | KODOKAN | 1:11 | 95% | Official Kodokan demo; title matches. |
| `half-guard-bottom` | new | Knee Shield Half Guard Basics | https://www.youtube.com/watch?v=q_ND-09HiWg | MMA Leech | 4:23 | 75% | Gustavo Gasperin, knee-shield half guard set-up. Covers one half-guard style, not all. |
| `back-control` | new | Back Concepts: Mastering Control with Seatbelt and Hooks! | https://www.youtube.com/watch?v=GAE-tkdm0vY | Avant-Garde BJJ | 2:02 | 75% | Seatbelt + hooks basics. Small channel; content matches description. |
| `rear-naked-choke` | new | 3 Effective Rear Naked Choke Variations You Should Know in BJJ | https://www.youtube.com/watch?v=k-mGiboo9V0 | Chewjitsu | 4:30 | 80% | Three RNC finishing variations; standard version shown first (title). 4:30. |
| `closed-guard` | add-primary | BJJ Closed Guard Principles | https://www.youtube.com/watch?v=KKxD5kdOkk0 | Stephan Kesting | 3:53 | 80% | Existing Atos clip (9:24) works but is long; put Stephan Kesting 3:53 first, keep Atos as second. |
| `scissor-sweep` | keep | Scissor Sweep for BJJ White Belts (Try These Adjustments) | https://www.youtube.com/watch?v=UBf7uF5x8GQ | Chewjitsu | 5:15 | 80% | Chewjitsu 5:15; fine. |
| `hip-bump-sweep` | keep | Closed Guard Sweep Hip Bump Sweep.mov | https://www.youtube.com/watch?v=9gOLkgms0QU | Great Grappling | 3:32 | 75% | Small channel, .mov upload; works. Keep unless a better one turns up. |
| `triangle-choke` | keep | Triangle Choke from Closed Guard by Nicholas Meregali | https://www.youtube.com/watch?v=rM8HMq3o9yY | Bernardo Faria BJJ Fanatics | 0:40 | 85% | Meregali, 0:40; fine. |
| `closed-guard-armbar` | keep | The Perfect Armbar from Closed Guard by GIANCARLO BODONI | https://www.youtube.com/watch?v=0pHtoOhxGso | Bernardo Faria BJJ Fanatics | 1:00 | 85% | Bodoni, 1:00; fine. |
| `knee-cut-pass` | new | BJJ Basics: Passing the Half Guard Knee Cut | https://www.youtube.com/watch?v=1guSnAAkPC0 | Ante Dzolic | 3:11 | 80% | Knee cut from half guard — matches the app's "top half guard" start. |
| `leg-drag` | new | Basic leg drag pass | https://www.youtube.com/watch?v=NPM9xwEurts | BJJ4Breakfast | 2:19 | 75% | Basic leg drag; small channel. |
| `side-control` | new | How to Hold Side Control Concepts (Hips, Shoulders, Neck) | https://www.youtube.com/watch?v=5dRzDEnFTqY | Chewjitsu | 5:34 | 80% | Holding side control (hips, shoulders, neck). 5:34, slightly over 5 min. |
| `north-south` | new | North South Position Details | https://www.youtube.com/watch?v=7yLV8MRp6Vc | Tips for Crushing Pressure / Gold BJJ | 4:56 | 75% | Donnie Baltazar (Gold BJJ), north-south control details. |
| `super-chill-cross-side` | new | Henry Akins - No Gi Side Control Top Game - Super Chill Position Concepts   (week 2) | https://www.youtube.com/watch?v=kPer7m9quiA | Black Dragon BJJ  / Cobra Kai Karate Dungannon | 3:28 | 75% | Class video from a gym teaching Henry Akins's "Super Chill" curriculum (supports the Akins attribution). Not Akins's own channel: reputability medium. |
| `paper-cutter-choke` | new | Paper Cutter Choke by Jeff Glover | https://www.youtube.com/watch?v=T46fOa6N4eE | BJJ Fanatics | 3:49 | 85% | Jeff Glover sample clip (BJJ Fanatics). |
| `cross-side-crucifix` | new | BJJ CRUCIFIX: Isolating The Near Arm With Top Leg by Gordon Ryan | https://www.youtube.com/watch?v=rh7TUm0ysww | BJJ Fanatics | 2:31 | 75% | Gordon Ryan: trapping the near arm with the top leg from side control = crucifix entry. |
| `cross-side-wrist-lock` | new | Low Risk, High Reward Wrist Lock from Side Control (If They Frame) | https://www.youtube.com/watch?v=NnQGrV6eA9U | Chewjitsu | 3:32 | 85% | Wrist lock from side control when they frame. |
| `knee-on-belly` | new | Knee On Stomach - Concepts & Principles | https://www.youtube.com/watch?v=sSmjbsEa2gA | JeanJacquesMachado | 2:40 | 80% | Jean Jacques Machado, knee-on-stomach concepts. |
| `mount` | new | How to Stop Losing Mount In BJJ (And Add More Pressure On Top) | https://www.youtube.com/watch?v=_1CrMowmTwc | Chewjitsu | 3:12 | 75% | Keeping mount and adding pressure. |
| `cross-grip-mount-control` | none | — | — | — | — | — | No good match found. Closest: Gordon Ryan "Wrist Control to Arm Bar" (55Ux8giP_PY, 3:46) — description does not say mount; 45%. Not recommended for paste. |
| `side-control-americana` | new | Slickest way to set up the Americana from side control! | https://www.youtube.com/watch?v=F7fcbptewRQ | Matt Arroyo Jiu Jitsu | 1:10 | 80% | Matt Arroyo, Americana set-up from side control. 1:10. |
| `side-control-kimura` | new | Increase Your Success with Kimura from Side Control | https://www.youtube.com/watch?v=SUgrQp558qA | Chewjitsu | 4:30 | 85% | Kimura from side control. |
| `side-control-straight-armbar` | new | Straight Armlock From Side Control: I Get Everyone With This! | https://www.youtube.com/watch?v=iPnQx-6RYpU | Roger Gracie TV | 3:18 | 85% | Roger Gracie, straight armlock from side control. |
| `side-control-triangle` | new | The Side Control Triangle Everyone Asks Me to Teach | https://www.youtube.com/watch?v=M0H3r6yg6lA | Brandon Mccaghren | 4:45 | 70% | Leg triangle from side control (title + description); exact entry may differ from the app's far-arm/near-arm pattern. |
| `mounted-armbar` | add-primary | BJJ For Beginners: How to Apply an Armbar from Mount Position | https://www.youtube.com/watch?v=6W5eTSsM6EY | Alliance Jiu Jitsu / Knoxville TN | 5:39 | 80% | Existing Danaher clip is 16:03; put this 5:39 beginner armbar-from-mount first, keep Danaher as reference. |
| `americana-from-mount` | keep | Americana Lock From Mount by Andre Galvao | https://www.youtube.com/watch?v=5M1wkbaOYUM | BJJ Fanatics | 4:46 | 85% | Galvão, 4:46; fine. |
| `ezekiel-choke` | new | Ezekiel Choke From Mount | https://www.youtube.com/watch?v=dy5zpktYMa0 | Lucas Lepri Brazilian Jiu Jitsu & Fitness | 0:47 | 80% | Lucas Lepri, Ezekiel from mount. 0:47. |
| `cross-collar-choke-from-mount` | keep | CROSS CHOKE   Andre Galvao | https://www.youtube.com/watch?v=n7I43wdRHwk | BJJ Fanatics | 0:17 | 75% | Galvão, 0:17 — very short, finish only. |
| `kesa-leg-americana` | replace | High Percentage Submission Attacks from Kesa Gatame | https://www.youtube.com/watch?v=nKITSItbeyM&t=66s | Stephan Kesting | 3:40 | 85% | Stephan Kesting chapter "Leg-assisted Americana" at 1:06 (from the video description). Existing OeyuqJgQ8yI is a general 4:43 kesa clip — keep as reference or drop. NOTE: the app's embed drops ?t=, so the card plays from 0:00. |
| `kesa-leg-straight-armbar` | replace | High Percentage Submission Attacks from Kesa Gatame | https://www.youtube.com/watch?v=nKITSItbeyM&t=85s | Stephan Kesting | 3:40 | 85% | Stephan Kesting chapter "Leg-assisted straight armbar" at 1:25 (from the video description). Existing OeyuqJgQ8yI is a general 4:43 kesa clip — keep as reference or drop. NOTE: the app's embed drops ?t=, so the card plays from 0:00. |
| `kesa-head-and-arm-choke` | keep | Kesa Gatame Into Head And Arm Choke! | https://www.youtube.com/watch?v=YVq4esK1FLc | The Grappling Academy | 5:49 | 80% | Keep YVq4esK1FLc (5:49). Shorter alternative: Ia9r2pHWYjE (2:38). Drop the shared general kesa clip. |
| `kesa-kneebar` | replace | High Percentage Submission Attacks from Kesa Gatame | https://www.youtube.com/watch?v=nKITSItbeyM&t=144s | Stephan Kesting | 3:40 | 85% | Stephan Kesting chapter "Kneebar vs back-climb attempt" at 2:24 (from the video description). Existing OeyuqJgQ8yI is a general 4:43 kesa clip — keep as reference or drop. NOTE: the app's embed drops ?t=, so the card plays from 0:00. |
| `north-south-triangle` | new | North South Into A Triangle | https://www.youtube.com/watch?v=Euv1dbDRpuQ | The Grappling Academy | 6:28 | 70% | North-south into a (leg) triangle. 6:28 — over the 5-min target; nothing shorter found. |
| `north-south-choke` | add-primary | How to Finish North South Choke (And Common Mistakes to Avoid) | https://www.youtube.com/watch?v=fyqluZ0CAXI | Chewjitsu | 5:10 | 85% | Existing Marcelo Garcia clip is 20:39; put Chewjitsu 5:10 first, keep Marcelo as reference. |
| `seoi-otoshi` | new | 背負落 / Seoi-otoshi | https://www.youtube.com/watch?v=vu1TMVNnq34 | KODOKAN | 1:21 | 95% | Official Kodokan demo; title matches. |
| `okuri-eri-jime` | new | 送襟絞 /  Okuri-eri-jime | https://www.youtube.com/watch?v=EiqyoVcIAi8 | KODOKAN | 1:23 | 95% | Official Kodokan demo; title matches. |
| `butterfly-sweep` | keep | Butterfly Sweep by Adam Wardzinski | https://www.youtube.com/watch?v=v7ZwfJRFDS8 | Bernardo Faria BJJ Fanatics | 1:00 | 85% | Wardzinski, 1:00; fine. |
| `kimura-from-turtle` | replace | Attacking the Kimura from the top turtle position | https://www.youtube.com/watch?v=OCLcRT-T6v8 | ATT ORLANDO | 2:11 | 85% | Existing GyR2TP4hjB0 is bottom-turtle rolling escapes (wrong side: the app move is TOP attacking turtle). |
| `upa-escape` | new | How to Escape the Mount - Why your UPA fails | https://www.youtube.com/watch?v=IgYot9fcBh0 | JeanJacquesMachado | 5:10 | 80% | Jean Jacques Machado, why the upa fails and how to fix it. 5:10. |
| `elbow-escape` | new | The tried and true head-to-knee mount escape | https://www.youtube.com/watch?v=8yo1SIJ8RYY | JeanJacquesMachado | 4:07 | 80% | Jean Jacques Machado, head-to-knee (elbow) escape from mount. |
| `side-control-hip-escape` | new | Escape Side Control Using Shrimp  Knee Shield   To Guard Recovery | https://www.youtube.com/watch?v=pi1D10mCDFw | Emerge Jiu Jitsu | 1:45 | 75% | Shrimp to knee shield to guard. Small channel. |
| `back-escape` | new | Explain back control escape like I'm 5 years old | https://www.youtube.com/watch?v=3Jd2llamfl8 | JeanJacquesMachado | 3:09 | 80% | Jean Jacques Machado, back escape basics. |
| `uchi-mata-sukashi` | new | 内股すかし / Uchi-mata-sukashi | https://www.youtube.com/watch?v=V-RS3uhtVWM | KODOKAN | 0:51 | 95% | Official Kodokan demo; title matches. |
| `osoto-gaeshi` | new | 大外返 / O-soto-gaeshi | https://www.youtube.com/watch?v=8ZjM3X_EANo | KODOKAN | 1:14 | 95% | Official Kodokan demo; title matches. |
| `tsubame-gaeshi` | new | 燕返 / Tsubame-gaeshi | https://www.youtube.com/watch?v=GwweWqqFB5g | KODOKAN | 1:03 | 95% | Official Kodokan demo; title matches. |
| `kouchi-gaeshi` | new | 小内返 / Ko-uchi-gaeshi | https://www.youtube.com/watch?v=_MWAdYi_LC4 | KODOKAN | 1:35 | 95% | Official Kodokan demo; title matches. |
| `ouchi-gaeshi` | new | 大内返 / O-uchi-gaeshi | https://www.youtube.com/watch?v=dCyZTXyjIXE | KODOKAN | 1:01 | 95% | Official Kodokan demo; title matches. |
| `harai-goshi-gaeshi` | new | 払腰返 / Harai-goshi-gaeshi | https://www.youtube.com/watch?v=4U3It-7PPsc | KODOKAN | 0:43 | 90% | Official Kodokan demo. Check it reaps from outside (IJF Art.18.2.2(6)); see legality doc. |
| `ushiro-goshi` | new | 後腰 / Ushiro-goshi | https://www.youtube.com/watch?v=ORIYstuxYT8 | KODOKAN | 1:03 | 95% | Official Kodokan demo; title matches. |
| `utsuri-goshi` | new | 移腰 / Utsuri-goshi | https://www.youtube.com/watch?v=4pQd_bEnlf0 | KODOKAN | 0:59 | 95% | Official Kodokan demo; title matches. |
| `ashi-guruma` | new | 足車 / Ashi-guruma | https://www.youtube.com/watch?v=ROeayhvom9U | KODOKAN | 0:56 | 95% | Official Kodokan demo; title matches. |
| `kosoto-gake` | new | 小外掛 / Ko-soto-gake | https://www.youtube.com/watch?v=8b6kY4s4zH4 | KODOKAN | 1:34 | 95% | Official Kodokan demo; title matches. |
| `sumi-gaeshi` | new | 隅返 / Sumi-gaeshi | https://www.youtube.com/watch?v=5VhduA5xkbA | KODOKAN | 1:01 | 95% | Official Kodokan demo; title matches. |
| `yoko-shiho-gatame` | new | 横四方固 /  Yoko-shiho-gatame | https://www.youtube.com/watch?v=TT7XJVSEQxA | KODOKAN | 1:53 | 95% | Official Kodokan demo; title matches. |
| `guard-kimura` | new | Kimura From Closed Guard For White Belts (Small Details To Improve Success) | https://www.youtube.com/watch?v=mVkKOPNGvjA | Chewjitsu | 5:01 | 85% | Kimura from closed guard. 5:01. |
| `guillotine-choke` | new | Guillotine Choke from Full Guard (Every White Belt Should Know This One) | https://www.youtube.com/watch?v=UbcqJETDUY8 | Chewjitsu | 4:25 | 85% | Guillotine from full guard. (Marcelo Garcia clip DLrXGWLtOoU was better but embedding is disabled.) |
| `omoplata` | new | BJJ | https://www.youtube.com/watch?v=t6K1eW9PugI | How To Omoplata From Bottom Full Guard / Evolve Mixed Martial Arts | 0:57 | 80% | Omoplata from closed guard, 0:57. |
| `kob-far-side-armbar` | new | Mastering the Far Side Armbar from Knee on Belly | https://www.youtube.com/watch?v=QJ_rrVbdDDw | Tarik BJJ | 2:48 | 85% | Far-side armbar from knee on belly. |
| `baseball-bat-choke` | new | Baseball Bat Choke From Knee on Belly by Bernardo Faria | https://www.youtube.com/watch?v=YUcw3VoIV94 | BJJ Fanatics | 3:39 | 90% | Bernardo Faria, baseball-bat choke from knee on belly. |

**Optional judo alternatives:** the official Kodokan `上四方固 / Kami-shiho-gatame` clip, https://www.youtube.com/watch?v=HFuMjOv0WN8 (0:41), could be a second video for `north-south`, which is also practised in judo. Kodokan also has escape clips such as "Yoko-shiho-gatame Escapes" (`yK_GSamSPko`, 1:22) and "Kami-shiho-gatame Escapes" (`seGsXy9I4G8`, 1:35). These fit the defensive stubs proposed in `research/legality-and-defense-2026-12.md`.

## Paste-ready `MoveResource` objects (grouped by move id)

There are 51 entries: 42 new, 6 replacements and 3 add-primary. Moves marked "keep" need no change.

```ts
// sasae-tsurikomi-ashi — REPLACE the existing video entry
"sasae-tsurikomi-ashi": [
  { label: "Official Kodokan demo — Sasae-tsurikomi-ashi", url: "https://www.youtube.com/watch?v=699i--pvYmE", source: "KODOKAN YouTube", kind: "video" },
],
// osoto-gari — REPLACE the existing video entry
"osoto-gari": [
  { label: "Official Kodokan demo — O-soto-gari", url: "https://www.youtube.com/watch?v=c-A_nP7mKAc", source: "KODOKAN YouTube", kind: "video" },
],
// half-guard-bottom — add (no video yet)
"half-guard-bottom": [
  { label: "Knee Shield Half Guard Basics", url: "https://www.youtube.com/watch?v=q_ND-09HiWg", source: "MMA Leech (YouTube)", kind: "video" },
],
// back-control — add (no video yet)
"back-control": [
  { label: "Back Concepts: Mastering Control with Seatbelt and Hooks!", url: "https://www.youtube.com/watch?v=GAE-tkdm0vY", source: "Avant-Garde BJJ (YouTube)", kind: "video" },
],
// rear-naked-choke — add (no video yet)
"rear-naked-choke": [
  { label: "3 Effective Rear Naked Choke Variations You Should Know in BJJ", url: "https://www.youtube.com/watch?v=k-mGiboo9V0", source: "Chewjitsu (YouTube)", kind: "video" },
],
// closed-guard — insert FIRST, keep the existing video after it
"closed-guard": [
  { label: "BJJ Closed Guard Principles", url: "https://www.youtube.com/watch?v=KKxD5kdOkk0", source: "Stephan Kesting (YouTube)", kind: "video" },
],
// knee-cut-pass — add (no video yet)
"knee-cut-pass": [
  { label: "BJJ Basics: Passing the Half Guard Knee Cut", url: "https://www.youtube.com/watch?v=1guSnAAkPC0", source: "Ante Dzolic (YouTube)", kind: "video" },
],
// leg-drag — add (no video yet)
"leg-drag": [
  { label: "Basic leg drag pass", url: "https://www.youtube.com/watch?v=NPM9xwEurts", source: "BJJ4Breakfast (YouTube)", kind: "video" },
],
// side-control — add (no video yet)
"side-control": [
  { label: "How to Hold Side Control Concepts (Hips, Shoulders, Neck)", url: "https://www.youtube.com/watch?v=5dRzDEnFTqY", source: "Chewjitsu (YouTube)", kind: "video" },
],
// north-south — add (no video yet)
"north-south": [
  { label: "North South Position Details", url: "https://www.youtube.com/watch?v=7yLV8MRp6Vc", source: "Tips for Crushing Pressure (YouTube)", kind: "video" },
],
// super-chill-cross-side — add (no video yet)
"super-chill-cross-side": [
  { label: "Henry Akins - No Gi Side Control Top Game - Super Chill Position Concepts   (week 2)", url: "https://www.youtube.com/watch?v=kPer7m9quiA", source: "Black Dragon BJJ  / Cobra Kai Karate Dungannon (YouTube)", kind: "video" },
],
// paper-cutter-choke — add (no video yet)
"paper-cutter-choke": [
  { label: "Paper Cutter Choke by Jeff Glover", url: "https://www.youtube.com/watch?v=T46fOa6N4eE", source: "BJJ Fanatics (YouTube)", kind: "video" },
],
// cross-side-crucifix — add (no video yet)
"cross-side-crucifix": [
  { label: "BJJ CRUCIFIX: Isolating The Near Arm With Top Leg by Gordon Ryan", url: "https://www.youtube.com/watch?v=rh7TUm0ysww", source: "BJJ Fanatics (YouTube)", kind: "video" },
],
// cross-side-wrist-lock — add (no video yet)
"cross-side-wrist-lock": [
  { label: "Low Risk, High Reward Wrist Lock from Side Control (If They Frame)", url: "https://www.youtube.com/watch?v=NnQGrV6eA9U", source: "Chewjitsu (YouTube)", kind: "video" },
],
// knee-on-belly — add (no video yet)
"knee-on-belly": [
  { label: "Knee On Stomach - Concepts & Principles", url: "https://www.youtube.com/watch?v=sSmjbsEa2gA", source: "JeanJacquesMachado (YouTube)", kind: "video" },
],
// mount — add (no video yet)
"mount": [
  { label: "How to Stop Losing Mount In BJJ (And Add More Pressure On Top)", url: "https://www.youtube.com/watch?v=_1CrMowmTwc", source: "Chewjitsu (YouTube)", kind: "video" },
],
// side-control-americana — add (no video yet)
"side-control-americana": [
  { label: "Slickest way to set up the Americana from side control!", url: "https://www.youtube.com/watch?v=F7fcbptewRQ", source: "Matt Arroyo Jiu Jitsu (YouTube)", kind: "video" },
],
// side-control-kimura — add (no video yet)
"side-control-kimura": [
  { label: "Increase Your Success with Kimura from Side Control", url: "https://www.youtube.com/watch?v=SUgrQp558qA", source: "Chewjitsu (YouTube)", kind: "video" },
],
// side-control-straight-armbar — add (no video yet)
"side-control-straight-armbar": [
  { label: "Straight Armlock From Side Control: I Get Everyone With This!", url: "https://www.youtube.com/watch?v=iPnQx-6RYpU", source: "Roger Gracie TV (YouTube)", kind: "video" },
],
// side-control-triangle — add (no video yet)
"side-control-triangle": [
  { label: "The Side Control Triangle Everyone Asks Me to Teach", url: "https://www.youtube.com/watch?v=M0H3r6yg6lA", source: "Brandon Mccaghren (YouTube)", kind: "video" },
],
// mounted-armbar — insert FIRST, keep the existing video after it
"mounted-armbar": [
  { label: "BJJ For Beginners: How to Apply an Armbar from Mount Position", url: "https://www.youtube.com/watch?v=6W5eTSsM6EY", source: "Alliance Jiu Jitsu (YouTube)", kind: "video" },
],
// ezekiel-choke — add (no video yet)
"ezekiel-choke": [
  { label: "Ezekiel Choke From Mount", url: "https://www.youtube.com/watch?v=dy5zpktYMa0", source: "Lucas Lepri Brazilian Jiu Jitsu & Fitness (YouTube)", kind: "video" },
],
// kesa-leg-americana — REPLACE the existing video entry
"kesa-leg-americana": [
  { label: "High Percentage Submission Attacks from Kesa Gatame", url: "https://www.youtube.com/watch?v=nKITSItbeyM&t=66s", source: "Stephan Kesting (YouTube)", kind: "video" },
],
// kesa-leg-straight-armbar — REPLACE the existing video entry
"kesa-leg-straight-armbar": [
  { label: "High Percentage Submission Attacks from Kesa Gatame", url: "https://www.youtube.com/watch?v=nKITSItbeyM&t=85s", source: "Stephan Kesting (YouTube)", kind: "video" },
],
// kesa-kneebar — REPLACE the existing video entry
"kesa-kneebar": [
  { label: "High Percentage Submission Attacks from Kesa Gatame", url: "https://www.youtube.com/watch?v=nKITSItbeyM&t=144s", source: "Stephan Kesting (YouTube)", kind: "video" },
],
// north-south-triangle — add (no video yet)
"north-south-triangle": [
  { label: "North South Into A Triangle", url: "https://www.youtube.com/watch?v=Euv1dbDRpuQ", source: "The Grappling Academy (YouTube)", kind: "video" },
],
// north-south-choke — insert FIRST, keep the existing video after it
"north-south-choke": [
  { label: "How to Finish North South Choke (And Common Mistakes to Avoid)", url: "https://www.youtube.com/watch?v=fyqluZ0CAXI", source: "Chewjitsu (YouTube)", kind: "video" },
],
// seoi-otoshi — add (no video yet)
"seoi-otoshi": [
  { label: "Official Kodokan demo — Seoi-otoshi", url: "https://www.youtube.com/watch?v=vu1TMVNnq34", source: "KODOKAN YouTube", kind: "video" },
],
// okuri-eri-jime — add (no video yet)
"okuri-eri-jime": [
  { label: "Official Kodokan demo — Okuri-eri-jime", url: "https://www.youtube.com/watch?v=EiqyoVcIAi8", source: "KODOKAN YouTube", kind: "video" },
],
// kimura-from-turtle — REPLACE the existing video entry
"kimura-from-turtle": [
  { label: "Attacking the Kimura from the top turtle position", url: "https://www.youtube.com/watch?v=OCLcRT-T6v8", source: "ATT ORLANDO (YouTube)", kind: "video" },
],
// upa-escape — add (no video yet)
"upa-escape": [
  { label: "How to Escape the Mount - Why your UPA fails", url: "https://www.youtube.com/watch?v=IgYot9fcBh0", source: "JeanJacquesMachado (YouTube)", kind: "video" },
],
// elbow-escape — add (no video yet)
"elbow-escape": [
  { label: "The tried and true head-to-knee mount escape", url: "https://www.youtube.com/watch?v=8yo1SIJ8RYY", source: "JeanJacquesMachado (YouTube)", kind: "video" },
],
// side-control-hip-escape — add (no video yet)
"side-control-hip-escape": [
  { label: "Escape Side Control Using Shrimp  Knee Shield   To Guard Recovery", url: "https://www.youtube.com/watch?v=pi1D10mCDFw", source: "Emerge Jiu Jitsu (YouTube)", kind: "video" },
],
// back-escape — add (no video yet)
"back-escape": [
  { label: "Explain back control escape like I'm 5 years old", url: "https://www.youtube.com/watch?v=3Jd2llamfl8", source: "JeanJacquesMachado (YouTube)", kind: "video" },
],
// uchi-mata-sukashi — add (no video yet)
"uchi-mata-sukashi": [
  { label: "Official Kodokan demo — Uchi-mata-sukashi", url: "https://www.youtube.com/watch?v=V-RS3uhtVWM", source: "KODOKAN YouTube", kind: "video" },
],
// osoto-gaeshi — add (no video yet)
"osoto-gaeshi": [
  { label: "Official Kodokan demo — O-soto-gaeshi", url: "https://www.youtube.com/watch?v=8ZjM3X_EANo", source: "KODOKAN YouTube", kind: "video" },
],
// tsubame-gaeshi — add (no video yet)
"tsubame-gaeshi": [
  { label: "Official Kodokan demo — Tsubame-gaeshi", url: "https://www.youtube.com/watch?v=GwweWqqFB5g", source: "KODOKAN YouTube", kind: "video" },
],
// kouchi-gaeshi — add (no video yet)
"kouchi-gaeshi": [
  { label: "Official Kodokan demo — Ko-uchi-gaeshi", url: "https://www.youtube.com/watch?v=_MWAdYi_LC4", source: "KODOKAN YouTube", kind: "video" },
],
// ouchi-gaeshi — add (no video yet)
"ouchi-gaeshi": [
  { label: "Official Kodokan demo — O-uchi-gaeshi", url: "https://www.youtube.com/watch?v=dCyZTXyjIXE", source: "KODOKAN YouTube", kind: "video" },
],
// harai-goshi-gaeshi — add (no video yet)
"harai-goshi-gaeshi": [
  { label: "Official Kodokan demo — Harai-goshi-gaeshi", url: "https://www.youtube.com/watch?v=4U3It-7PPsc", source: "KODOKAN YouTube", kind: "video" },
],
// ushiro-goshi — add (no video yet)
"ushiro-goshi": [
  { label: "Official Kodokan demo — Ushiro-goshi", url: "https://www.youtube.com/watch?v=ORIYstuxYT8", source: "KODOKAN YouTube", kind: "video" },
],
// utsuri-goshi — add (no video yet)
"utsuri-goshi": [
  { label: "Official Kodokan demo — Utsuri-goshi", url: "https://www.youtube.com/watch?v=4pQd_bEnlf0", source: "KODOKAN YouTube", kind: "video" },
],
// ashi-guruma — add (no video yet)
"ashi-guruma": [
  { label: "Official Kodokan demo — Ashi-guruma", url: "https://www.youtube.com/watch?v=ROeayhvom9U", source: "KODOKAN YouTube", kind: "video" },
],
// kosoto-gake — add (no video yet)
"kosoto-gake": [
  { label: "Official Kodokan demo — Ko-soto-gake", url: "https://www.youtube.com/watch?v=8b6kY4s4zH4", source: "KODOKAN YouTube", kind: "video" },
],
// sumi-gaeshi — add (no video yet)
"sumi-gaeshi": [
  { label: "Official Kodokan demo — Sumi-gaeshi", url: "https://www.youtube.com/watch?v=5VhduA5xkbA", source: "KODOKAN YouTube", kind: "video" },
],
// yoko-shiho-gatame — add (no video yet)
"yoko-shiho-gatame": [
  { label: "Official Kodokan demo — Yoko-shiho-gatame", url: "https://www.youtube.com/watch?v=TT7XJVSEQxA", source: "KODOKAN YouTube", kind: "video" },
],
// guard-kimura — add (no video yet)
"guard-kimura": [
  { label: "Kimura From Closed Guard For White Belts (Small Details To Improve Success)", url: "https://www.youtube.com/watch?v=mVkKOPNGvjA", source: "Chewjitsu (YouTube)", kind: "video" },
],
// guillotine-choke — add (no video yet)
"guillotine-choke": [
  { label: "Guillotine Choke from Full Guard (Every White Belt Should Know This One)", url: "https://www.youtube.com/watch?v=UbcqJETDUY8", source: "Chewjitsu (YouTube)", kind: "video" },
],
// omoplata — add (no video yet)
"omoplata": [
  { label: "BJJ", url: "https://www.youtube.com/watch?v=t6K1eW9PugI", source: "How To Omoplata From Bottom Full Guard (YouTube)", kind: "video" },
],
// kob-far-side-armbar — add (no video yet)
"kob-far-side-armbar": [
  { label: "Mastering the Far Side Armbar from Knee on Belly", url: "https://www.youtube.com/watch?v=QJ_rrVbdDDw", source: "Tarik BJJ (YouTube)", kind: "video" },
],
// baseball-bat-choke — add (no video yet)
"baseball-bat-choke": [
  { label: "Baseball Bat Choke From Knee on Belly by Bernardo Faria", url: "https://www.youtube.com/watch?v=YUcw3VoIV94", source: "BJJ Fanatics (YouTube)", kind: "video" },
],
```

## Not done / caveats

- **I didn't watch the videos.** Check the 70–75% BJJ picks before they go on the cards: `side-control-triangle`, `north-south-triangle`, `super-chill-cross-side`, `cross-side-crucifix`, `back-control`, `leg-drag` and `half-guard-bottom`.
- **`super-chill-cross-side`:** the clip is a class video from Black Dragon BJJ, a gym that teaches Henry Akins's "Super Chill" material. The clip supports the Akins attribution, but it isn't Akins's own channel. If Geoffrey wants only Akins's own content, the official clips are paid course samples or long (21 min and up). **Decision (Geoffrey, 2026-12-16): use only free material.** Keep this free class clip and don't use paid Akins course content.
- **Links can break later.** Videos can be removed or have embedding turned off. A re-check is quick: query `https://www.youtube.com/oembed?url=<watch-url>&format=json`.
