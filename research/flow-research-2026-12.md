# Flow, Combination & Reaction Research — December 2026

Review document for Geoffrey. **Nothing in here has been applied to `data/`.** Every proposed change is written in the app's existing shape so it can be pasted in after review.

- Scope: all 61 moves in `data/moves.ts`, all 8 clusters / 31 nodes / 62 edges in `data/flows.ts`, and all 102 `decisionView` branches on 29 moves.
- Inputs read: `data/moves.ts`, `data/flows.ts`, `lib/types.ts`, `research/technique-staging.md`, and in `~/Desktop/judo throws/`: `judo-app-second-opinion.md`, `judo-app-note-routing.md`, `judo-bjj-notes-cleaned.md`.
- Written 2026-12-16 by a Claude Code side session.

---

## 0. How to read this document

**Claim tags.** Every factual claim ends with `[source-id, confidence%]`.
- **F** = *found*: a source says this directly.
- **I** = *inferred*: my reasoning from sources or mechanics, with no source saying it outright. Inferred claims are capped at 65%.
- **O** = *owner*: from Geoffrey's own class notes in `~/Desktop/judo throws/`. These count as instructor-taught but are not externally verified.

**Verdicts on existing data.**
- ✅ **confirmed**: a source supports the trigger → action → result.
- ⚠️ **questionable**: plausible but no source found, or the target/semantics look off. The reason is given.
- ❌ **wrong**: contradicts a source, mechanics, or the app's own field semantics.

**Honesty notes on method**
1. Most sources were read through search-result excerpts plus a handful of full-page fetches: Wikipedia kata pages, Judo Info "Forms of Counters", bestjudo, Koka Kids, and Kitakaze. Instructional videos and paywalled courses were **not** watched. For that reason no claim exceeds 85%.
2. Two of the three classic judo "counter kata" are **not official Kodokan kata**: Go-no-sen-no-kata, and the Tani/Otani counter list on Judo Info. Recent scholarship doubts that Go-no-sen-no-kata ever existed in Japan [S5, F 80%]. Nage-waza-ura-no-kata (Mifune) is also non-Kodokan [S4, F 85%]. I use them as evidence that a counter is *taught*, not as Kodokan canon. When two lists disagree, both are shown.
3. The super-chill / paper-cutter / crucifix / wrist-lock group appears to come from one curriculum, "BJJ Equipment" in the `resources` fields. I found no independent source for those branches, so they are marked ⚠️ *unsourced*, **not** wrong.

---

## 1. Summary

### 1.1 Highest-value additions (ranked)

| # | Addition | Why it matters | Source / conf. |
|---|---|---|---|
| 1 | **Hip-bump → Kimura (posted arm) → Guillotine (leans forward)**, the classic closed-guard triad. Needs two new moves: `guard-kimura` and `guillotine-choke`. | The most-taught closed-guard reaction chain is missing. The hip-bump page currently branches only to triangle and armbar, and neither branch is sourced. | B1, B2, B3 — F 85% (kimura), F 75% (guillotine) |
| 2 | **True kaeshi-waza (counter) layer for Judo**: uchi-mata-sukashi, osoto-gaeshi, tsubame-gaeshi, kouchi-gaeshi, ouchi-gaeshi, harai-goshi-gaeshi, plus ushiro-goshi and utsuri-goshi against hip throws. New cluster `judo-kaeshi-waza-chain`. | The app has **no** throw that counters another throw. Every official kaeshi name is on the IJF/Kodokan list. | S1, S3, S12–S17 — F 80–85% |
| 3 | **Osoto-gari renraku by uke's step**: attacked leg steps back → Ashi-guruma / Harai-goshi; other leg steps back → Kosoto-gake (nidan); weight shifts off the leg → Sasae. Uke tries Tani-otoshi → Ouchi-gari. | The osoto page has 3 owner-note branches but none for uke's *footwork*, which is the core of the position → reaction model. | S7 — F 60% (single blog author) |
| 4 | **Kouchi-gari → Seoi-nage** (uke steps back, then comes forward), plus kouchi → ouchi and kouchi → kosoto. | This is the canonical small-reap-to-shoulder-throw link. Seoi-nage currently has no "follows from". | S9, S10 — F 70% |
| 5 | **Uchi-mata page**: setups from kouchi / kosoto / ouchi. If blocked → Ouchi-gari, Tani-otoshi, Sumi-gaeshi. Uchi-mata → Harai-goshi renraku. Countered by Uchi-mata-sukashi. | Uchi-mata has no decisionView. Its `counteredByIds` mixes a follow-up with a counter (see 1.2). | S11 — F 70%; S12 — F 80% |
| 6 | **Knee-cut defensive reactions**: knee shield → switch to Leg Drag; bottom underhook / wrestle-up → re-pummel or back out; leg lasso. | The knee-cut branches model only the passer's success paths, not what the bottom player does. | B7, B8, B9 — F 70% |
| 7 | **Knee-on-belly attacks**: bottom pushes the knee → far-side armbar or near-side armbar; collar grip → baseball-bat choke. | The KOB page has no submission branches, and its b2 is a no-op. | B19, B20 — F 70% |
| 8 | **Escape → re-entry loop**: Elbow escape → half guard → butterfly hooks → Butterfly sweep → top. | This fixes the owner's own blind spot B ("escapes are endpoints, not loops"). | B23 — F 70% |
| 9 | **Tomoe-nage → Juji-gatame** standing-to-ground transition. | This is the app's first cross-over from tachi-waza into ne-waza. | S21, S22 — F 65% |
| 10 | **Americana-from-mount DV**: arm straightens → Mounted Armbar. **Side-control-kimura DV**: arm straightens → Straight Armbar. | The chain exists in the relationships, but only one of the three side-control arm-lock pages has a decision view. | B4, B5, B6 — F 75–80% |

### 1.2 Errors found

| # | Where | Problem | Verdict |
|---|---|---|---|
| E1 | `lib/types.ts` field names vs. UI labels | `followUpIds` is rendered as **"Follows from"** and `counteredByIds` as **"If defended, look for"** (`app/moves/[id]/page.tsx` ~L296–346, `components/MoveCard.tsx` L19–21). The data was written under *both* meanings. For example, `scissor-sweep.counteredByIds = [hip-bump-sweep]` fits the UI label but is false by the field name, while `rear-naked-choke.counteredByIds = [back-escape]` fits the field name but reads as nonsense under the UI label ("if your RNC is defended, look for… back escape"). | ❌ structural |
| E2 | `kesa-gatame.counterToIds = [kesa-kneebar]` and `kesa-kneebar.counteredByIds = [kesa-gatame]` | Reversed. The kneebar counters **uke's back-take escape** from kesa, not kesa-gatame itself. | ❌ |
| E3 | `closed-guard-armbar.counterToIds = [triangle-choke]` | The armbar does not counter a triangle. It is the *if-defended follow-up* of the triangle. | ❌ |
| E4 | `half-guard-bottom.setupForIds = [closed-guard, knee-cut-pass]` | Perspective mix-up. The knee cut is the **top** player's pass against half guard, not something bottom "sets up". | ❌ |
| E5 | Flow `bjj-closed-guard-chain` edge "Butterfly sweep to top" from `bjj-closed-guard-bottom`, and `butterfly-sweep.fromPositionIds` including `closed-guard` | Butterfly hooks need the legs *open*: seated, open, or half guard. They cannot be inserted from a closed guard without opening it. | ❌ (mechanics) [B23, I 65%] |
| E6 | `uchi-mata.counteredByIds = [harai-goshi, tai-otoshi]` | Mixed meanings. Harai-goshi is a renraku *follow-up* [S11]. Tai-otoshi is a *counter by uke* in Mifune's ura-no-kata [S4]. One field cannot hold both. | ⚠️ |
| E7 | `kesa-gatame.alternativeMoveIds` and `kata-gatame.alternativeMoveIds` → `yoko-shiho-gatame` | Dangling id: that move does not exist. | ❌ |
| E8 | `okuri-eri-jime.fromPositionIds = [kesa-gatame, kata-gatame]` and the owner-note description | Okuri-eri-jime is classically a **rear** collar choke [I 75%; it sits beside hadaka-jime in Katame-no-kata, S24]. The owner's "cross-collar from top" choke better matches **kata-juji-jime / gyaku-juji-jime**, Kodokan's cross-collar chokes [S24, I 65%]. Ask the instructor. | ⚠️ naming |
| E9 | `kimura-from-turtle` b1 → `side-control-straight-armbar` | The owner's note says "throw your legs over for an armbar", which is a juji-gatame-style finish, not the side-control straight armbar. | ⚠️ wrong target [O] |
| E10 | First 16 Judo throws: `relatedMoveIds` == `alternativeMoveIds` (identical arrays) | The arrays are copy-pasted, so the "alternative" field carries no information. | ⚠️ |
| E11 | Flow `bjj-escape-chain` edge "Use upa to reverse" lands in `bjj-guard-recovery` | Upa ends with **you on top**, inside their guard [B16, F 75%]. It is not guard recovery. | ⚠️ wrong target node |
| E12 | `knee-on-belly` b2 ("Use Knee on Belly as a passing checkpoint", no moveId) | A no-op: it is not an action. | ⚠️ |
| E13 | `north-south` b4 "Climb to Mount" when the opponent turns | Mechanically doubtful. From north-south you normally return to side control first. | ⚠️ [I 50%] |
| E14 | `side-control.worksWellWithIds` duplicates `setupForIds` (americana, triangle); `kesa-gatame` likewise | This is the duplication the owner's second opinion (#5) flagged. It is still there. | ⚠️ |

### 1.3 Proposed new flow clusters
1. **`judo-kaeshi-waza-chain`**: uke attacks → tori counters (§7.1).
2. **`judo-small-reap-renraku-chain`**: kouchi / kosoto / ouchi → seoi / uchi-mata by uke's step direction (§7.2).
3. **`bjj-escape-to-offense-loop`**: mount bottom → elbow escape → half guard → butterfly → sweep → top (§7.3).
4. **`bjj-knee-on-belly-attack-chain`**: knee-on-belly pressure → push reaction → armbar / choke / mount (§7.4).
5. Extension, not new: add hip-bump → kimura / guillotine nodes to `bjj-closed-guard-chain` (§7.5).
6. **`judo-tachi-to-newaza-chain`**: tomoe-nage → juji-gatame, and the throw landing → kesa pin (§7.6, smaller confidence).

### 1.4 Counts
- Moves covered: **61 / 61**.
- Existing items reviewed: **164** (102 decision branches + 62 flow edges).
- Verdicts (hand-tallied from the tables in §3–§5):
  - Decision branches: **✅ 54 · ⚠️ 48 · ❌ 0**.
  - Flow edges: **✅ 40 · ⚠️ 21 · ❌ 1** (E5).
  - Totals: **✅ 94 · ⚠️ 69 · ❌ 1**.
- Relationship fields, separately: **7 ❌**. These are E1 (structural field/label mismatch) plus R1–R6 in §6. There are also 8 ⚠️ (R7–R13 and E10).
- Most ⚠️ are "no source found", not "looks wrong". The breakdown is in each table.
- Additions proposed:
  - **33 new decision branches** (§8.1–8.7, including 4 new decisionViews: uchi-mata, kouchi-gari, americana-from-mount, side-control-kimura).
  - **26 new flow edges**.
  - **5 new clusters + 1 extension**.
  - **17 new move stubs** (14 core, 3 optional ≤60%).
  - **16 relationship-field fixes** (R1–R16).
- The §8.9 unsourced list is kept separate and is **not** recommended for paste.

---

## 2. Sources

Judo
- **S1** IJF/Kodokan Classification of Judo (British Judo copy) — https://www.britishjudo.org.uk/wp-content/uploads/2025/06/IJF-Kodokan-Classification-of-Judo.pdf
- **S2** IJF techniques site — https://judo.ijf.org
- **S3** List of Kodokan judo techniques (Wikipedia) — https://en.wikipedia.org/wiki/List_of_Kodokan_judo_techniques
- **S4** Nage-waza-ura-no-kata (Mifune; non-Kodokan) — https://en.wikipedia.org/wiki/Nage-Waza-Ura-no-kata
- **S5** Go-no-sen-no-kata (non-Kodokan; existence disputed) — https://en.wikipedia.org/wiki/Go-no-sen-no-kata
- **S6** Judo Info, "Forms of Counters" (Tani / Otani list; non-Kodokan) — https://judoinfo.com/?p=259
- **S7** bestjudo.com, "Renrakuwaza – Combinations and Integrated Attack Systems" (Khadaji, 2006; webmaster, no credentials listed) — https://www.bestjudo.com/blog/20228/khadaji/renrakuwaza-combinations-and-integrated-attack-systems
- **S8** Kitakaze Budo blog, "Renraku waza – technique combinations" (anonymous) — https://kitakazebudo.blogspot.com/2012/04/renraku-waza-technique-combinations.html
- **S9** Koka Kids Judo, "Kouchi-gari into Morote Seoi-nage" — https://kokakids.substack.com/p/kouchi-gari-into-morote-seoi-nage
- **S10** Koka Kids, Kouchi-gari page — https://www.kokakids.co.uk/judo-throws/kouchi-gari
- **S11** Koka Kids, Uchi-mata page — https://www.kokakids.co.uk/fr/judo-throws/uchi-mata
- **S12** Uchi mata sukashi (Wikipedia) — https://en.wikipedia.org/wiki/Uchi_mata_sukashi
- **S13** Osoto gaeshi (Wikipedia) — https://en.wikipedia.org/wiki/Osoto_gaeshi
- **S14** Tsubame gaeshi (Wikipedia) — https://en.wikipedia.org/wiki/Tsubame_gaeshi
- **S15** Harai goshi gaeshi (Wikipedia) — https://en.wikipedia.org/wiki/Harai_goshi_gaeshi
- **S16** Kouchi gaeshi (Wikipedia) — https://en.wikipedia.org/wiki/Kouchi_gaeshi
- **S17** Ouchi gaeshi (Wikipedia) — https://en.wikipedia.org/wiki/Ouchi_gaeshi
- **S18** Kesa-gatame (Wikipedia) — https://en.wikipedia.org/wiki/Kesa-gatame
- **S19** BJJ Fanatics, "Don't get stuck in kesa gatame again" — https://bjjfanatics.com/blogs/news/don-t-get-stuck-in-kesa-gatame-again
- **S20** Judo Info, Elie Morrell (7th dan) on kesa-gatame — https://judoinfo.com/?p=332
- **S21** Superstar Judo, Craig Fallon, "Tomoe nage into juji gatame" — https://www.superstarjudo.com/craig-fallon/season:4/videos/6-tomoe-nage-into-juji-gatame-vmix-superstar-1080p
- **S22** Shintaro Higashi, Natsumi Tsunoda tomoe-nage breakdown — https://shintarohigashi.com/blog/natsumi-tomoe-nage
- **S23** Tomoe nage (Wikipedia) — https://en.wikipedia.org/wiki/Tomoe_nage
- **S24** Katame-no-kata (Wikipedia; Kodokan's 15 groundwork techniques) — https://en.wikipedia.org/wiki/Katame-no-kata

BJJ
- **B1** Grapplearts (Stephan Kesting), hip bump sweep — https://www.grapplearts.com/hip-bump-sweep-from-closed-guard
- **B2** BJJ Fanatics, "Fundamental hip bump attacks with Craig Jones" — https://bjjfanatics.com/blogs/news/fundamental-hip-bump-attacks-with-craig-jones
- **B3** BJJEE, "Use the hip bump sweep to set up these 3 attacks" — https://www.bjjee.com/articles/use-the-hip-bump-sweep-to-set-up-these-3-attacks/
- **B4** Senso BJJ / Graciemag, "Side control: 3 fundamental submissions" — https://sensobjj.com/blogs/graciemag-1/side-control-3-fundamental-submissions
- **B5** Evolve MMA, "BJJ 101: The Americana" — https://evolve-mma.com/blog/bjj-101-the-americana/
- **B6** Grapplearts, "Near vs far side kimura armlocks" — https://www.grapplearts.com/near-vs-far-side-kimura-armlocks/
- **B7** Grapplearts, "Knee cut counters" — https://www.grapplearts.com/knee-cut-counters/
- **B8** BJJ Fanatics, "How to counter the knee slice pass" — https://bjjfanatics.com/blogs/news/how-to-counter-the-knee-slice-pass
- **B9** Atos On Demand, "Leg Drag Counter to the Knee Shield" — https://live.atosbjjondemand.com/passing/videos/leg-drag-counter-to-the-knee-shield
- **B10** BJJ Fanatics, "2 in or 2 out: triangle prevention and defense" — https://bjjfanatics.com/blogs/news/2-in-or-2-out-triangle-prevention-and-defense
- **B11** BJJ Fanatics, "Escaping the triangle" — https://bjjfanatics.com/blogs/news/escaping-the-triangle
- **B12** Gracie University, Lesson 10 Triangle Choke — https://www.gracieuniversity.com/Pages/Public/Lesson?sh=2062
- **B13** Gracie University, Elbow Escape (mount) — https://www.gracieuniversity.com/Pages/Public/Lesson.aspx?sh=1887
- **B14** Gracie University, Lesson 33 Elbow Escape (side mount) — https://www.gracieuniversity.com/Pages/Public/Lesson.aspx?sh=258
- **B15** Gracie University, Lesson 52 Standard Rear Choke Defense — https://www.gracieuniversity.com/Pages/Public/Lesson.aspx?sh=527
- **B16** BJJ Fanatics, "The upa escape: revisiting a classic" — https://bjjfanatics.com/blogs/news/the-upa-escape-revisiting-a-classic
- **B17** Grapplearts, "How to defend and escape the rear naked choke" — https://www.grapplearts.com/how-to-defend-and-escape-the-rear-naked-choke
- **B18** BJJ Fanatics, "Back escape BJJ" — https://bjjfanatics.com/blogs/news/back-escape-bjj
- **B19** BJJ Fanatics, "Three submission options from knee on belly" — https://bjjfanatics.com/blogs/news/three-submission-options-from-knee-on-belly
- **B20** Gracie Barra, "Knee on the belly submissions" (Marcio Feitosa) — https://graciebarra.com/gb-news/gb-technique-knee-on-the-belly-submissions
- **B21** BJJ Fanatics, "Getting submissions with the scissor sweep" — https://bjjfanatics.com/blogs/news/getting-submissions-with-the-scissor-sweep
- **B22** BJJ Fanatics, "Scissor sweep triangle combo with Tom DeBlass" — https://bjjfanatics.com/blogs/news/scissor-sweep-triangle-combo-with-professor-tom-deblass
- **B23** BJJEE, "BJJ basics: elbow escape from mount to butterfly sweep" — https://www.bjjee.com/articles/bjj-basics-elbow-escape-from-mount-to-butterfly-sweep/
- **B24** BJJ Fanatics, "How to counter the butterfly sweep defense" — https://bjjfanatics.com/blogs/news/how-to-counter-the-butterfly-sweep-defense
- **B25** Saulo Ribeiro, *Jiu-Jitsu University* (Victory Belt, 2008): survival-first curriculum (mount, back, side, KOB escapes). Summary: https://en.wikipedia.org/wiki/Saulo_Ribeiro
- **B26** Gracie Combatives course listing (guillotine, kimura-from-guard, trap-and-roll lessons) — https://www.gracieuniversity.com/Pages/Public/Course?se=293
- **B27** Knee-on-stomach (Wikipedia) — https://en.wikipedia.org/wiki/Knee-on-stomach
- **B28** Digitsu, "Stack defense" (user-generated; low weight) — https://digitsu.com/t/stack-defense

Owner
- **O** — `~/Desktop/judo throws/judo-bjj-notes-cleaned.md`, `judo-app-note-routing.md`, `judo-app-second-opinion.md`.

---

## 3. Judo — standing (tachi-waza)

### 3.1 Cluster `judo-foot-sweep-chain` (root: standard grip movement)

**Edges**

| Edge | Verdict | Note |
|---|---|---|
| movement → light foot (deashi) | ✅ | Deashi-harai attacks the advancing foot [S3, F 80%]. |
| movement → knee line (hiza) | ⚠️ | Unsourced. Plausible because both share forward-diagonal kuzushi [I 55%]. |
| movement → lateral travel (okuri) | ✅ | This is the definition of okuriashi-harai [S3, F 80%]. |
| movement → ankle line (sasae) | ⚠️ | Unsourced [I 55%]. |
| knee line → reset (recovery) | ✅ | A generic reset, sound [I 65%]. |
| lateral → light foot (deashi) | ⚠️ | Unsourced [I 55%]. Note that S8 gives the *reverse* order: hiza → okuri. |

**Missing edges.** Sources found:
- hiza-guruma → okuriashi-harai when uke steps through with the other leg [S8, F 55%].
- okuriashi-harai → sasae-tsurikomi-ashi when uke's foot has already planted [S8, F 55%].
- okuriashi-harai → kosoto-gari when uke pulls the foot back [S8, F 55%].
- deashi-harai is countered by deashi-harai, i.e. tsubame-gaeshi [S5, S6, S14, F 80%].

#### deashi-harai — Forward Foot Sweep
- From: standard movement. Leads to: a clean finish; if blocked, the other sweeps.
- Counters to it: **tsubame-gaeshi**, uke sweeping tori's sweeping foot [S14, F 85%; S5, S6 F 75%]. Tsubame-gaeshi is also the first technique of Kaeshi-no-kata [S14, F 75%].

| Branch | Verdict | Note |
|---|---|---|
| b0 step → deashi direct | ✅ | [S3, F 80%] |
| b1 block → hiza | ⚠️ | Unsourced [I 55%] |
| b2 lateral → okuri | ✅ | By definition [S3, F 75%] |
| b3 ankle → sasae | ⚠️ | Unsourced [I 55%] |

Relationships: `setupForIds: [okuriashi-harai]` ⚠️. No source says deashi *sets up* okuri. Move it to `worksWellWithIds` [I 60%].

#### okuriashi-harai — Following Foot Sweep
- Counter: tsubame-gaeshi is listed against okuriashi-harai in Mifune's ura-no-kata [S4, F 80%].

| Branch | Verdict | Note |
|---|---|---|
| b0 both feet travel → okuri | ✅ | [S3, F 80%] |
| b1 one foot separates → deashi | ⚠️ | Unsourced [I 55%] |
| b2 shortened step → hiza | ⚠️ | Unsourced [I 50%] |

Missing: planted foot → sasae; foot pulled back → kosoto-gari [S8, F 55%].

#### hiza-guruma — Knee Wheel

| Branch | Verdict | Note |
|---|---|---|
| b0 foot settles → hiza | ✅ | Hiza-guruma blocks at the knee [S3, F 70%] |
| b1 foot light → deashi | ⚠️ | Unsourced [I 55%] |
| b2 ankle → sasae | ⚠️ | Unsourced [I 55%] |

Missing: uke steps through → okuriashi-harai [S8, F 55%]. Counter: hiza-guruma by hiza-guruma [S5, F 50%, disputed kata]. Hiza-guruma also counters kouchi-gari [S4, F 75%].

#### sasae-tsurikomi-ashi — Ankle Block

| Branch | Verdict | Note |
|---|---|---|
| b0 ankle → sasae | ✅ | [S3, F 70%] |
| b1 foot light → deashi | ⚠️ | Unsourced [I 55%] |
| b2 knee → hiza | ⚠️ | Unsourced [I 55%] |

Countered by sumi-otoshi [S4, F 70%]. Sasae also *counters* kouchi-gari and hane-goshi [S5, F 50%] and serves as an osoto follow-up [S7, F 55%].

### 3.2 Cluster `judo-forward-pressure-chain` (root: forward pressure with grips)

| Edge | Verdict | Note |
|---|---|---|
| → inside reap (ouchi) | ✅ | [S3, F 65%] |
| → hip entry (o-goshi) | ✅ | [S3, F 65%] |
| inside reap defended → turn throw (uchi-mata) | ✅ | Ouchi is a listed set-up for uchi-mata [S11, F 70%] |
| hip entry blocked → turn throw (tai-otoshi) | ⚠️ | Unsourced. The only sourced tai-otoshi/hip-throw link is tai-otoshi as a *counter* to uchi-mata [S4] [I 50%] |
| turn-throw → seoi-otoshi drop | ✅ | [O] foot-sweep fake → seoi-otoshi |
| turn-throw → reset | ✅ | Generic [I 65%] |

#### osoto-gari — Large Outer Reap

| Branch | Verdict | Note |
|---|---|---|
| b0 stiff arms → drop elbow, enter | ✅ | [O] |
| b1 grip-break pull-back → osoto | ✅ | [O] |
| b2 pushes forward → rotate & reap | ✅ | [O]. Push–pull action-reaction is standard renraku logic [S7, I 60%] |

Missing reactions [S7, F 60%]:
- uke steps back with the **attacked** leg → **Ashi-guruma** (some coaches use Harai-goshi).
- uke steps back with the **other** leg (preparing osoto-gaeshi) → **Kosoto-gake** (nidan). S7 calls this "more feint than combination".
- uke takes all weight off the attacked leg → **Sasae-tsurikomi-ashi** (left side) or **Ouchi-gari**.
- uke attempts **Tani-otoshi** → **Ouchi-gari** stops it and keeps tori on top.

Counters to osoto:
- **Osoto-gaeshi** [S13, F 85%].
- Osoto-gari against osoto [S5, F 50%].
- Harai-goshi [S6, F 55%].

`relatedMoveIds`/`worksWellWithIds` (ouchi, kosoto) ⚠️: unsourced pairings, though harmless.

#### ouchi-gari — Large Inner Reap
- No decisionView.
- Combinations: ouchi → uchi-mata [S11, F 70%]; kouchi → ouchi [S10, F 65%].
- Counters:
  - **Ouchi-gaeshi** [S17, F 80%; S4 F 75%].
  - Ushiro-goshi [S6, F 55%].
  - Okuriashi-harai [S5, F 50%].
- `worksWellWithIds: [kouchi-gari, osoto-gari]`: kouchi ✅ [S10]; osoto ⚠️ (osoto → ouchi is sourced only as the anti-tani-otoshi follow-up [S7]).

#### kouchi-gari — Small Inner Reap
- No decisionView.
- Combinations:
  - **kouchi → morote/ippon seoi-nage**: the reap drives uke back; uke recovers forward into the seoi [S9, F 75%].
  - kouchi → ouchi; kouchi → kosoto [S10, F 65%].
  - kouchi as an uchi-mata setup [S11, F 70%].
- Counters:
  - **Kouchi-gaeshi** [S16, F 80%].
  - Hiza-guruma [S4, F 70%].
  - Sasae [S5, F 50%].
  - Okuriashi-harai [S6, F 50%].
- `worksWellWithIds: [kosoto-gari, ouchi-gari]` ✅ [S10].

#### kosoto-gari — Small Outer Reap
- Combinations: kouchi → kosoto [S10, F 65%]; okuri (foot pulled back) → kosoto [S8, F 55%].
- Countered by **tai-otoshi** [S6, F 55%]. For kosoto-*gake*, tai-otoshi is listed too [S5, F 50%].
- `worksWellWithIds: [kouchi-gari, osoto-gari]`: kouchi ✅, osoto ⚠️.

#### uchi-mata — Inner Thigh Throw
- No decisionView.
- Setups: kouchi, kosoto, ouchi [S11, F 70%].
- If blocked: **sumi-gaeshi, ouchi-gari, tani-otoshi** [S11, F 70%].
- Renraku: uchi-mata → **harai-goshi** [S11, F 70%].
- Counters:
  - **Uchi-mata-sukashi**: tori (the defender) steps aside so the leg misses, then throws forward [S12, F 80%]. Kodokan classes it as te-waza [S1, F 80%].
  - **Uchi-mata-gaeshi** [S1, F 75%].
  - Tai-otoshi [S4, F 70%] (a commentary says Mifune actually used o-guruma).
  - Te-guruma [S5, F 50%].
- `counteredByIds: [harai-goshi, tai-otoshi]` ⚠️ E6: split by meaning.

#### harai-goshi — Sweeping Hip Throw
- Counters:
  - **Harai-goshi-gaeshi** (Kodokan accepted) [S15, F 80%].
  - **Ushiro-goshi** [S4, S6, F 70%].
  - **Utsuri-goshi** [S5, F 50%].
- `worksWellWithIds: [uchi-mata, o-goshi]`: uchi-mata ✅ [S11]; o-goshi ⚠️ unsourced.

#### o-goshi — Major Hip Throw
- Counter: **ippon-seoi-nage** [S4, F 70%].
- Generic hip-throw counters ushiro-goshi / utsuri-goshi [S4–S6, I 60%].
- Pairings with uki-goshi and tsurikomi-goshi ⚠️: family siblings rather than combinations [I 55%].

#### uki-goshi — Floating Hip
- Counter: **yoko-wakare** [S4, F 70%].
- Uki-goshi itself counters koshi-guruma [S5, F 50%].

#### koshi-guruma — Hip Wheel
- Counters: **utsuri-goshi** [S6, F 55%]; uki-goshi [S5, F 50%].

#### tsurikomi-goshi — Lifting-Pulling Hip
- The owner's sleeve-throw note routes here [O].
- No combination sources found. ⚠️ All relationships are unsourced.

#### tai-otoshi — Body Drop
- `counteredByIds: [tomoe-nage]` ⚠️. No source found for tomoe-nage as either a tai-otoshi follow-up or a counter [I 40%].
- Sourced counters to tai-otoshi: **ko-tsuri-goshi** [S4, F 70%].
- Tai-otoshi is itself a counter to kosoto-gari / kosoto-gake [S5, S6, F 55%] and to uchi-mata [S4, F 70%]. These are strong "Counters" (`counterToIds`) candidates.

#### seoi-nage — Two-Arm Shoulder Throw (morote)
- Follows from **kouchi-gari** [S9, F 75%].
- Counters:
  - Ippon-seoi → **uki-waza** [S6, F 55%].
  - Seoi → **yoko-guruma** [S4, F 70%].
  - Seoi → **sumi-gaeshi** [S5, F 50%].
- Owner note: the "Mongolian throw" (same-side sleeve plus collar) matches morote mechanics [O]. Unverified name.
- `worksWellWithIds: [tai-otoshi, tomoe-nage]` ⚠️ unsourced.

#### seoi-otoshi — Shoulder Drop
- Set up by a foot-sweep fake; if the drop is defended, stand back up into seoi [O].
- Name unconfirmed by the owner's instructor [O]. Seoi-otoshi is on the Kodokan list [S3, F 80%].
- No external combination source found.

#### tomoe-nage — Circle Throw
- **Tomoe-nage → juji-gatame** transition [S21, F 65%]. Gripping above the elbow makes the straight transition to juji-gatame easier [S22, F 60%].
- Maki-tomoe-nage leads into tate-shiho-gatame [S23, F 65%].
- `worksWellWithIds: [tai-otoshi, seoi-nage]` ⚠️ unsourced.

---

## 4. Judo — groundwork (`judo-newaza-control-chain`)

| Edge | Verdict | Note |
|---|---|---|
| side pin → arm isolation (juji) | ✅ | Uke's elbow pull-out escape from kesa exposes the arm [S18, F 60%] |
| side pin → re-pin (kata-gatame) | ⚠️ | Unsourced [I 55%] |
| catch kesa leg Americana | ✅ | [O] |
| extend to straight armbar | ✅ | [O] |
| head-and-arm choke | ✅ | [O] |
| kesa kneebar on back-take roll | ✅ | [O]. The trigger (uke pulls the elbow out and goes for tori's back) is a documented escape [S18, F 60%] |
| circle to north-south | ⚠️ | Unsourced [I 60%] |
| arm isolation → re-pin (recovery) | ✅ | Generic [I 65%] |

#### kesa-gatame — Scarf Hold

| Branch | Verdict | Note |
|---|---|---|
| b0 dangling arm → leg Americana | ✅ | [O] |
| b1 arm straightened → leg straight armbar | ✅ | [O] |
| b2 pushes head → head-and-arm choke | ✅ | [O] |
| b3 rolls for back → kneebar | ✅ | [O], trigger [S18] |

Escapes uke uses (missing as reactions):
- **Bridge and roll** [S18, S19, F 75%]. Tori counters by keeping the head elevated, which weakens the bridge [S18, F 70%].
- **Leg hook** [S19, F 65%].
- **Elbow pull-out → back take** [S18, F 65%].

Fixes E2, E7, and E14 apply.

#### kata-gatame — Shoulder Hold
- `setupForIds: [juji-gatame]` ⚠️ unsourced.
- Overlap: the app's `kesa-head-and-arm-choke` is essentially the arm-triangle shape that judo pins as kata-gatame [I 60%]. Consider linking them as `alternativeMoveIds`.

#### juji-gatame — Cross Armlock
- `followUpIds` ("Follows from") `[kesa-gatame, kata-gatame]` ⚠️. Add **tomoe-nage** [S21, F 65%].
- This is the same lock as BJJ `closed-guard-armbar` and `mounted-armbar` (ude-hishigi-juji-gatame) [S24, F 80%]. The owner's blind spot C applies.

#### okuri-eri-jime — Sliding Collar Choke
- See E8. A rear choke [I 75%]; the owner's technique is probably kata-juji-jime [I 65%].
- `fromPositionIds` should be `back-control`, not kesa / kata [I 70%].

#### kesa-leg-americana · kesa-leg-straight-armbar · kesa-head-and-arm-choke · kesa-kneebar
- All four come from the owner's class notes [O]. No external source was fetched.
- `practice: Jiu-Jitsu, alsoPracticedIn: Judo` is fine. Under IJF rules, only elbow locks are legal in judo, so the Americana (shoulder lock) and the kneebar are **illegal in judo competition** [I 70%; IJF rule not fetched]. Flag in `safetyNotes`.
- `kesa-kneebar.counteredByIds: [kesa-gatame]` ❌ E2.

---

## 5. BJJ

### 5.1 Cluster `bjj-closed-guard-chain`

| Edge | Verdict | Note |
|---|---|---|
| bottom → top via scissor | ✅ | [B21, B22, F 70%] |
| bottom → top via butterfly | ❌ | E5 |
| bottom → sit-up lane | ✅ | [B1, F 80%] |
| bottom → arm split (triangle) | ✅ | One-in-one-out is the triangle condition [B10, F 75%] |
| arm split self-loop → armbar | ✅ | [B11, F 65%] |
| sit-up → top | ✅ | [B1, F 80%] |
| arm split → rebuild (recovery) | ✅ | Generic [I 65%] |

#### closed-guard

| Branch | Verdict | Note |
|---|---|---|
| b0 wide base, leans → scissor | ✅ | [B21, F 65%] |
| b1 postures up → hip bump | ✅ | [B1, F 80%] |
| b2 one in, one out → triangle | ✅ | [B10, F 75%] |
| b3 protects triangle, elbow exposed → armbar | ✅ | [B11, F 65%] |
| b4 stands → leg-hook sweep | ✅ | [O] |

Missing:
- hip bump defended by posting arm → **kimura** [B1, B2, B3, F 85%].
- leans forward on hip bump → **guillotine** [B3, F 75%].
- triangle defended → **omoplata** [B11 excerpt, F 60%].

#### scissor-sweep

| Branch | Verdict | Note |
|---|---|---|
| b0 base widens → finish | ✅ | [B21, F 65%] |
| b1 backs posture → hip bump | ⚠️ | Unsourced [I 55%] |
| b2 arm split → triangle | ✅ | [B22, F 70%] |

Missing: scissor blocked → **armbar on the gripped arm** [B21 excerpt, F 60%].

`counteredByIds: [hip-bump-sweep, closed-guard-armbar]` ⚠️: correct under the UI label, wrong under the field name (E1).

#### hip-bump-sweep

| Branch | Verdict | Note |
|---|---|---|
| b0 posture up → bump | ✅ | [B1, F 80%] |
| b1 arms separate → triangle | ⚠️ | Unsourced [I 50%] |
| b2 posting arm recovers → armbar | ⚠️ | Unsourced. Sources give **kimura** on the posted arm [B1–B3, F 85%] |

#### triangle-choke

| Branch | Verdict | Note |
|---|---|---|
| b0 one in/one out → finish | ✅ | [B10, B12, F 75%] |
| b1 defended, elbow extends → armbar | ✅ | [B11, F 65%] |
| b2 posture rises → hip bump | ⚠️ | Unsourced [I 50%] |

Defender's reactions (missing): **posture early**, **stack** (must transition, not pause) [B28, B11, F 60%]; yank the arm out before the legs lock [B11, F 60%].

#### closed-guard-armbar

| Branch | Verdict | Note |
|---|---|---|
| b0 elbow line clears → armbar | ✅ | [B11, F 60%] |
| b1 entry crowded → triangle | ✅ | The armbar ↔ triangle pair is standard [B11, I 60%] |
| b2 rips posture → hip bump | ⚠️ | Unsourced [I 50%] |

`counterToIds: [triangle-choke]` ❌ E3. Owner: shrimp to get parallel [O].

#### butterfly-sweep
- No decisionView.
- `fromPositionIds: [closed-guard, half-guard-bottom]`: closed-guard ❌ (E5); half guard ✅ [B23, F 65%]. Add an elbow-escape origin [B23, F 70%].
- Defender reactions: pinches the knees [B24 excerpt, F 55%], whizzer [unsourced].
- Owner: no hook → outside-foot pressure variation [O].

### 5.2 Cluster `bjj-half-guard-chain`

| Edge | Verdict | Note |
|---|---|---|
| bottom → guard rebuild | ✅ | Knee shield / frame recovery [B7, F 60%] |
| bottom → top settles | ✅ | Crossface + underhook flattening [B8, F 65%] |
| top → pass finish (knee cut) | ✅ | [B8, F 70%] |
| top → guard rebuild | ✅ | [B7, F 60%] |

#### half-guard-bottom
- E4 applies.
- Missing bottom-player options: **wrestle up to single leg** when the passer's knee is down [B7 / digitsu excerpt, F 60%]; **knee shield**; **leg lasso** [B7, F 60%]; **butterfly sweep** [B23, F 65%].

#### knee-cut-pass

| Branch | Verdict | Note |
|---|---|---|
| b0 cuts cleanly → side control | ✅ | [B8, F 75%] |
| b1 turns → knee on belly | ⚠️ | Unsourced [I 55%] |
| b2 knee line drifts → leg drag | ✅ | Knee cut + leg drag are taught as a pair [BJJ Fanatics "using the knee cut and leg drag against De La Riva", F 60%] |

Missing bottom reactions:
- **knee shield** → **leg drag** [B9, F 70%].
- **underhook / wrestle-up** → back out and re-pummel, or flatten with crossface [B7, B8, F 60%].
- **leg lasso** → reset distance [B7, F 55%].

#### leg-drag

| Branch | Verdict | Note |
|---|---|---|
| b0 hips pinned → side control | ✅ | [B9, F 60%] |
| b1 turns away → knee on belly | ⚠️ | Unsourced [I 55%]. Turning away more often gives **turtle / back** [O] |
| b2 re-pummels → knee cut | ✅ | [as above, F 60%] |

Missing: opponent turtles → **kimura-from-turtle** [O]; opponent grabs your arm to roll from turtle → rotate toward that side and pull the arm out [O].

### 5.3 Cluster `bjj-top-control-chain`

| Edge | Verdict | Note |
|---|---|---|
| passing → side control | ✅ | [B8, F 75%] |
| passing → KOB (leg drag) | ⚠️ | [I 55%] |
| side → KOB | ⚠️ | Plausible [B27, I 60%] |
| side ↺ super chill | ⚠️ | Unsourced |
| side ↺ north-south | ⚠️ | Unsourced [I 60%] |
| side ↺ kesa | ✅ | Kesa is a side hold [S18, F 60%] |
| side ↺ paper cutter | ⚠️ | Unsourced |
| side ↺ Americana | ✅ | [B4, B5, F 80%] |
| side ↺ kimura (rotated Americana defense) | ✅ | [B4, F 65%] |
| side ↺ straight armbar | ✅ | [B4, B5, F 80%] |
| side ↺ side triangle | ✅ | [O] |
| side ↺ crucifix | ⚠️ | Unsourced |
| side ↺ wrist lock | ⚠️ | Unsourced |
| side → mount | ✅ | Top switches hips toward legs to mount [B14 excerpt, F 60%] |
| KOB → mount | ✅ | [B27, F 65%] |
| KOB → side (recovery) | ✅ | [B27, F 60%] |
| mount ↺ cross-grip | ⚠️ | Unsourced |
| mount ↺ mounted armbar | ⚠️ | Trigger unsourced [I 60%] |
| mount ↺ Americana | ✅ | [B5, F 75%] |
| mount ↺ gi choke | ⚠️ | Unsourced [I 60%] |
| mount ↺ Ezekiel | ⚠️ | Unsourced [I 60%] |
| mount → KOB (recovery) | ⚠️ | More typically mount → side control or technical mount [I 55%] |

#### side-control

| Branch | Verdict | Note |
|---|---|---|
| b0 elbow collectable → super chill | ⚠️ | Unsourced |
| b1 shoulders pinned → north-south | ⚠️ | Unsourced [I 60%] |
| b2 frames → knee on belly | ⚠️ | [I 60%] |
| b3 turns → mount | ✅ | [B14, F 60%] |
| b4 chin turns → paper cutter | ⚠️ | Unsourced |
| b5 bent arm → Americana | ✅ | [B4, B5, F 80%] |
| b6 arm traps → side triangle | ✅ | [O] |
| b7 head-and-arm → kesa | ✅ | [S18, F 60%] |
| b8 loses pin → reset | ✅ | Generic |

Missing bottom reactions: **elbow escape / shrimp** (B14) → follow the hip and re-pin, or float to KOB [B14, I 60%]. Bottom pushes away → near-side straight armbar [B20, F 60% (stated for KOB, transferable)].

#### north-south (Judo: kami-shiho-gatame)
- `japaneseName` should note **Kami-shiho-gatame** as the Kodokan equivalent pin [S24, F 75%].

| Branch | Verdict | Note |
|---|---|---|
| b0 → kesa | ⚠️ | Unsourced [I 55%] |
| b1 → side control | ✅ | Generic [I 65%] |
| b2 arm deep → north-south choke | ✅ | [O] |
| b3 → north-south triangle | ✅ | [O] |
| b4 turns → mount | ⚠️ | E13 |

#### super-chill-cross-side · paper-cutter-choke · cross-side-crucifix · cross-side-wrist-lock
All 15 branches are ⚠️ *unsourced*: there was no independent source beyond the in-app "BJJ Equipment" curriculum. Internally they are consistent, and every branch loops back to super-chill on failure, which is good. No ❌ found. Recommend finding the original video for each and adding it as a `resources` entry before treating these as verified.

| Move | Branches | Verdict |
|---|---|---|
| super-chill-cross-side | b0–b3 | ⚠️ ×4 |
| paper-cutter-choke | b0–b2 | ⚠️ ×3 |
| cross-side-crucifix | b0–b2 | ⚠️ ×3 |
| cross-side-wrist-lock | b0–b2 | ⚠️ ×3 |

#### side-control-americana

| Branch | Verdict | Note |
|---|---|---|
| b0 bent arm → finish | ✅ | [B5, F 80%] |
| b1 rotates → kimura | ✅ | [B4, F 65%] |
| b2 straightens → straight armbar | ✅ | [B4, B5, F 80%] |

#### side-control-kimura · side-control-straight-armbar
- No decisionView.
- Kimura → arm straightens → straight armbar / juji (near-side kimura to armbar) [B6, F 70%].
- Near-side kimura also leads to back takes [B6 cheatsheet excerpt, F 55%].

#### side-control-triangle · north-south-triangle · north-south-choke
- From owner notes [O].

| Move | Branch | Verdict |
|---|---|---|
| side-control-triangle | b0 lock | ✅ [O] |
| side-control-triangle | b1 arm slips → NS triangle | ✅ [O] |
| side-control-triangle | b2 traps loose → side control | ✅ [O] |

#### knee-on-belly

| Branch | Verdict | Note |
|---|---|---|
| b0 turns → mount | ✅ | [B27, F 65%] |
| b1 turns in → side control | ✅ | [I 65%] |
| b2 "checkpoint" | ⚠️ | E12 |

Missing:
- **pushes the knee** → **far-side armbar** [B19, F 70%].
- pushes away with arms → **near-side straight armbar** or **far-side Americana** [B20, F 65%].
- collar grip set → **baseball-bat choke** [B19, F 65%].

#### mount

| Branch | Verdict | Note |
|---|---|---|
| b0 → cross-grip | ⚠️ | Unsourced |
| b1 arm high → mounted armbar | ⚠️ | [I 60%] |
| b2 bent arm → Americana | ✅ | [B5, F 75%] |
| b3 gi grip → collar choke | ⚠️ | Unsourced [I 60%] |
| b4 turns → back | ⚠️ | Common teaching, but no source fetched [I 60%] |
| b5 unstable → KOB | ⚠️ | [I 55%] |
| b6 space → side | ✅ | Generic [I 65%] |

Missing: Americana defended by straightening → **mounted armbar** [B5, F 80%]. Bottom **bridges / upa** → post and widen [B16, I 60%]. Bottom **elbow-escapes** → follow the knee back in [B13, I 55%].

#### cross-grip-mount-control

| Branch | Verdict | Note |
|---|---|---|
| b0 tighten | ⚠️ | Unsourced |
| b1 bridge → post, keep mount | ⚠️ | Unsourced |
| b2 arm retracts → mount | ⚠️ | Unsourced |

#### mounted-armbar · americana-from-mount · ezekiel-choke · cross-collar-choke-from-mount
- No decisionViews.
- Americana ↔ armbar is sourced [B5, F 80%].
- The Ezekiel and gi cross-collar from mount: no external source fetched (⚠️ for any branch to them).

### 5.4 Cluster `bjj-back-control-chain`

| Edge | Verdict | Note |
|---|---|---|
| top → choke lane | ✅ | [B15, B17, F 75%] |
| top → defense (hand fight) | ✅ | Two-on-one on the choking arm is the primary defense [B17, F 70%] |
| defense → top keeps ride | ✅ | [I 65%] |

#### back-control · rear-naked-choke
- `rear-naked-choke.counteredByIds: [back-escape]` ⚠️ E1: true as a counter, nonsense under the UI label.
- Defender reactions:
  - **chin tuck + two-on-one** [B17, F 70%].
  - **pull the choking hand down to the chest** [B17, F 60%].
  - **shift hips toward the locked side** [excerpt, F 55%].
- Missing attacker answers: when the hand fight is lost → switch to an armbar from the back, or (gi) bow-and-arrow. Unsourced; not proposed for paste.

### 5.5 Cluster `bjj-escape-chain`

| Edge | Verdict | Note |
|---|---|---|
| mount bottom → upa | ⚠️ | Technique ✅ [B16, F 80%], but the target node is wrong (E11) |
| mount bottom → elbow escape | ✅ | [B13, F 80%] |
| mount bottom → side bottom | ⚠️ | Plausible [I 60%] |
| side bottom → guard | ✅ | [B14, F 80%] |
| back bottom → guard | ✅ | [B18, F 65%] |
| back bottom → side bottom | ⚠️ | Plausible [I 60%] |

#### upa-escape

| Branch | Verdict | Note |
|---|---|---|
| b0 trap arm + foot → bridge | ✅ | [B16, F 80%] |
| b1 post free → elbow escape | ✅ | Upa posted → elbow escape is a taught sequence [cursa excerpt, F 60%] |
| b2 scramble into cross-body → hip escape | ⚠️ | [I 60%] |

#### elbow-escape

| Branch | Verdict | Note |
|---|---|---|
| b0 mount wide → elbow escape | ✅ | [B13, F 80%] |
| b1 narrows → upa | ✅ | Reverse of the above [I 65%] |
| b2 loses knee line → side escape | ⚠️ | [I 60%] |

Missing: elbow escape → half guard → **butterfly sweep** [B23, F 70%].

#### side-control-hip-escape

| Branch | Verdict | Note |
|---|---|---|
| b0 frames hold → recover guard | ✅ | [B14, F 80%] |
| b1 climbs higher → shell | ⚠️ | [I 55%] |
| b2 shifts to mount → mount escapes | ✅ | [B14 excerpt, F 60%] |

#### back-escape

| Branch | Verdict | Note |
|---|---|---|
| b0 choking arm controlled → escape | ✅ | [B15, B17, B18, F 75%] |
| b1 lands in pin → side escape | ⚠️ | [I 60%] |

`followUpIds` (Follows from) is missing `back-control`.

#### kimura-from-turtle

| Branch | Verdict | Note |
|---|---|---|
| b0 arm bent → kimura | ✅ | [O] |
| b1 straightens → armbar | ⚠️ | E9 (target move) |

---

## 6. Relationship-type audit (all moves)

Rules I applied. These follow `technique-staging.md` "Connection Terms" plus what the UI actually displays:
- `setupForIds` = "Sets up": this move tends to lead into X.
- `followUpIds` = **displayed "Follows from"**: X leads into this move.
- `counterToIds` = "Counters": this move answers X.
- `counteredByIds` = **displayed "If defended, look for"**.
- `worksWellWithIds` = complementary, non-directional.

| # | Move.field | Issue | Fix |
|---|---|---|---|
| R1 | `kesa-gatame.counterToIds` | ❌ E2 | Remove `kesa-kneebar`; add `kesa-kneebar` to `setupForIds` |
| R2 | `kesa-kneebar.counteredByIds` | ❌ E2 | Remove `kesa-gatame`; set `followUpIds: ["kesa-gatame"]` (already effectively from `fromPositionIds`) |
| R3 | `closed-guard-armbar.counterToIds` | ❌ E3 | Remove; put `closed-guard-armbar` in `triangle-choke.counteredByIds` (already there) |
| R4 | `half-guard-bottom.setupForIds` | ❌ E4 | Remove `knee-cut-pass`; add `butterfly-sweep` |
| R5 | `kesa-gatame` / `kata-gatame` `.alternativeMoveIds` | ❌ E7 | Remove `yoko-shiho-gatame`, or add the move (§8.8) |
| R6 | `butterfly-sweep.fromPositionIds` | ❌ E5 | `["half-guard-bottom", "elbow-escape"]` |
| R7 | `uchi-mata.counteredByIds` | ⚠️ E6 | `["ouchi-gari", "harai-goshi"]` (if-defended follow-ups); tai-otoshi goes to `tai-otoshi.counterToIds` |
| R8 | `rear-naked-choke.counteredByIds` | ⚠️ E1 | Remove `back-escape`; put `rear-naked-choke` in `back-escape.counterToIds` |
| R9 | `scissor-sweep` / `hip-bump-sweep` / `triangle-choke` `.counteredByIds` | ✅ under the UI label | Keep, but see E1 recommendation |
| R10 | `tai-otoshi.counteredByIds` | ⚠️ unsourced | Remove `tomoe-nage`; add `tai-otoshi.counterToIds: ["kosoto-gari", "uchi-mata"]` |
| R11 | `deashi-harai.setupForIds` | ⚠️ | Move `okuriashi-harai` → `worksWellWithIds` |
| R12 | `side-control.worksWellWithIds` | ⚠️ E14 | Remove `side-control-americana` and `side-control-triangle` (already in setupFor) |
| R13 | `kesa-gatame.worksWellWithIds` | ⚠️ E14 | Remove `kesa-leg-americana` and `kesa-head-and-arm-choke` |
| R14 | `back-escape.followUpIds` | missing | `["back-control", "rear-naked-choke"]` |
| R15 | `juji-gatame.followUpIds` | add | `+ "tomoe-nage"` |
| R16 | `seoi-nage.followUpIds` | add | `["kouchi-gari"]` |

**E1 recommendation, structural (owner decision).** Either rename the fields in `lib/types.ts` (`followUpIds → followsFromIds`, `counteredByIds → ifDefendedIds`) and add a **new** `counteredByIds` for real counters, or change the UI labels to match the field names. Renaming is safer, because the current *data* mostly follows the UI labels.

---

## 7. Proposed new flow clusters (paste-ready, `PositionFlowCluster`)

Every node's `moveIds` uses existing ids **or** a new stub id from §8.8. Those are marked `// NEW`.

### 7.1 `judo-kaeshi-waza-chain`

```ts
{
  id: "judo-kaeshi-waza-chain",
  title: "Judo Counter-Throw Chain (Kaeshi-waza)",
  practice: "Judo",
  summary: "Uke attacks; tori reads the attack and counters with a kaeshi or sukashi technique instead of only blocking.",
  rootNodeId: "judo-uke-attacks",
  nodes: [
    { id: "judo-uke-attacks", label: "Uke commits to an attack", practice: "Judo", summary: "Uke turns in or reaches with a leg; tori's balance is intact.", moveIds: ["uchi-mata", "osoto-gari", "deashi-harai", "kouchi-gari", "ouchi-gari", "harai-goshi", "o-goshi"] },
    { id: "judo-counter-leg", label: "Leg-attack counter", practice: "Judo", summary: "Tori counters a reap or sweep with the same or a mirrored leg action.", moveIds: ["osoto-gaeshi", "tsubame-gaeshi", "kouchi-gaeshi", "ouchi-gaeshi"] }, // NEW ids
    { id: "judo-counter-void", label: "Void the attack (sukashi)", practice: "Judo", summary: "Tori removes the target leg so uke's attack hits air, then throws forward.", moveIds: ["uchi-mata-sukashi"] }, // NEW
    { id: "judo-counter-hip", label: "Hip-throw counter", practice: "Judo", summary: "Tori drops the hips behind uke's hip entry and lifts or shifts across.", moveIds: ["ushiro-goshi", "utsuri-goshi", "harai-goshi-gaeshi"] } // NEW
  ],
  edges: [
    { fromNodeId: "judo-uke-attacks", toNodeId: "judo-counter-void", trigger: "Uke turns in for uchi-mata and reaches between your legs.", label: "Uchi-mata-sukashi", kind: "attack", moveId: "uchi-mata-sukashi" },        // S12 80%
    { fromNodeId: "judo-uke-attacks", toNodeId: "judo-counter-leg", trigger: "Uke reaps with osoto-gari without fully breaking your balance.", label: "Osoto-gaeshi", kind: "attack", moveId: "osoto-gaeshi" },              // S13 85%
    { fromNodeId: "judo-uke-attacks", toNodeId: "judo-counter-leg", trigger: "Uke attacks the foot with deashi- or okuriashi-harai.", label: "Tsubame-gaeshi", kind: "attack", moveId: "tsubame-gaeshi" },                    // S14 85%, S4
    { fromNodeId: "judo-uke-attacks", toNodeId: "judo-counter-leg", trigger: "Uke reaps with kouchi-gari.", label: "Kouchi-gaeshi", kind: "attack", moveId: "kouchi-gaeshi" },                                                     // S16 80%
    { fromNodeId: "judo-uke-attacks", toNodeId: "judo-counter-leg", trigger: "Uke reaps with ouchi-gari.", label: "Ouchi-gaeshi", kind: "attack", moveId: "ouchi-gaeshi" },                                                        // S17 80%, S4
    { fromNodeId: "judo-uke-attacks", toNodeId: "judo-counter-hip", trigger: "Uke turns in for harai-goshi and the sweeping leg is in the air.", label: "Harai-goshi-gaeshi", kind: "attack", moveId: "harai-goshi-gaeshi" }, // S15 80%
    { fromNodeId: "judo-uke-attacks", toNodeId: "judo-counter-hip", trigger: "Uke enters a hip throw (harai-goshi / ouchi) and tori's hips are behind uke's.", label: "Ushiro-goshi", kind: "attack", moveId: "ushiro-goshi" }, // S4, S6 70%
    { fromNodeId: "judo-uke-attacks", toNodeId: "judo-counter-hip", trigger: "Uke enters koshi-guruma or harai-goshi and tori can lift and step across.", label: "Utsuri-goshi", kind: "attack", moveId: "utsuri-goshi" },  // S5, S6 55%
    { fromNodeId: "judo-counter-leg", toNodeId: "judo-uke-attacks", trigger: "The counter is mistimed and uke recovers.", label: "Reset grips", kind: "recovery" }
  ]
}
```

### 7.2 `judo-small-reap-renraku-chain`

```ts
{
  id: "judo-small-reap-renraku-chain",
  title: "Judo Small-Reap Combination Chain",
  practice: "Judo",
  summary: "Small inner/outer reaps make uke step; the step direction chooses the follow-up throw.",
  rootNodeId: "judo-small-reap-threat",
  nodes: [
    { id: "judo-small-reap-threat", label: "Small-reap threat", practice: "Judo", summary: "Tori attacks kouchi-gari convincingly enough that uke must move a foot.", moveIds: ["kouchi-gari", "kosoto-gari"] },
    { id: "judo-uke-recovers-forward", label: "Uke steps back then recovers forward", practice: "Judo", summary: "After escaping the reap, uke's weight comes back forward into tori.", moveIds: ["seoi-nage"] },
    { id: "judo-uke-retreats", label: "Uke keeps retreating", practice: "Judo", summary: "Uke steps back and weight stays on the heels.", moveIds: ["ouchi-gari", "kosoto-gari"] },
    { id: "judo-uke-forward-loaded", label: "Uke loaded forward on the toes", practice: "Judo", summary: "The reaps have pushed uke to brace forward.", moveIds: ["uchi-mata"] }
  ],
  edges: [
    { fromNodeId: "judo-small-reap-threat", toNodeId: "judo-uke-recovers-forward", trigger: "Uke pulls the reaped foot back, then comes forward to recover.", label: "Kouchi-gari into seoi-nage", kind: "attack", moveId: "seoi-nage" }, // S9 75%
    { fromNodeId: "judo-small-reap-threat", toNodeId: "judo-uke-retreats", trigger: "Uke steps back from kouchi and stays heavy on the heels.", label: "Kouchi-gari into ouchi-gari", kind: "attack", moveId: "ouchi-gari" },      // S10 65%
    { fromNodeId: "judo-small-reap-threat", toNodeId: "judo-uke-retreats", trigger: "Uke lifts the reaped foot and the outside of the other heel is exposed.", label: "Kouchi-gari into kosoto-gari", kind: "attack", moveId: "kosoto-gari" }, // S10 65%
    { fromNodeId: "judo-uke-retreats", toNodeId: "judo-uke-forward-loaded", trigger: "Uke braces forward against the back-reap.", label: "Ouchi-gari into uchi-mata", kind: "attack", moveId: "uchi-mata" },                       // S11 70%
    { fromNodeId: "judo-uke-forward-loaded", toNodeId: "judo-uke-retreats", trigger: "Uchi-mata is blocked by uke dropping the hips.", label: "Uchi-mata into ouchi-gari", kind: "transition", moveId: "ouchi-gari" }                // S11 70%
  ]
}
```

### 7.3 `bjj-escape-to-offense-loop`

```ts
{
  id: "bjj-escape-to-offense-loop",
  title: "BJJ Escape-To-Offense Loop",
  practice: "Jiu-Jitsu",
  summary: "Escapes do not end at guard: the elbow escape lands in half guard, which feeds butterfly hooks and a sweep back to top.",
  rootNodeId: "bjj-loop-mount-bottom",
  nodes: [
    { id: "bjj-loop-mount-bottom", label: "Mount bottom", practice: "Jiu-Jitsu", summary: "Pinned under mount, frames up.", moveIds: ["elbow-escape", "upa-escape"] },
    { id: "bjj-loop-half-guard", label: "Half guard recovered", practice: "Jiu-Jitsu", summary: "One leg recovered; on the side, underhook fight starts.", moveIds: ["half-guard-bottom"] },
    { id: "bjj-loop-butterfly", label: "Butterfly hooks in", practice: "Jiu-Jitsu", summary: "Second leg recovered as a hook; sitting up.", moveIds: ["butterfly-sweep"] },
    { id: "bjj-loop-top", label: "Back on top", practice: "Jiu-Jitsu", summary: "Sweep completed; top position.", moveIds: ["mount", "side-control"] }
  ],
  edges: [
    { fromNodeId: "bjj-loop-mount-bottom", toNodeId: "bjj-loop-half-guard", trigger: "The mount is too wide to upa but one knee can be made light.", label: "Elbow escape to half guard", kind: "recovery", moveId: "elbow-escape" },    // B13 80%
    { fromNodeId: "bjj-loop-half-guard", toNodeId: "bjj-loop-butterfly", trigger: "The second knee comes inside and you can sit up on an underhook.", label: "Insert butterfly hooks", kind: "transition", moveId: "butterfly-sweep" },     // B23 70%
    { fromNodeId: "bjj-loop-butterfly", toNodeId: "bjj-loop-top", trigger: "The arm scoop gets under the shoulder and the hook can lift.", label: "Butterfly sweep to top", kind: "attack", moveId: "butterfly-sweep" },                // B23 70%
    { fromNodeId: "bjj-loop-mount-bottom", toNodeId: "bjj-loop-top", trigger: "The arm and foot on one side are trapped.", label: "Upa reversal", kind: "attack", moveId: "upa-escape" }                                                   // B16 80%
  ]
}
```

### 7.4 `bjj-knee-on-belly-attack-chain`

```ts
{
  id: "bjj-knee-on-belly-attack-chain",
  title: "BJJ Knee-On-Belly Attack Chain",
  practice: "Jiu-Jitsu",
  summary: "Knee-on-belly pressure forces the bottom player to push; the push opens the armbar or choke.",
  rootNodeId: "bjj-kob-pressure",
  nodes: [
    { id: "bjj-kob-pressure", label: "Knee-on-belly pressure", practice: "Jiu-Jitsu", summary: "Knee across the torso, far collar or far arm controlled.", moveIds: ["knee-on-belly"] },
    { id: "bjj-kob-arm-push", label: "Bottom pushes the knee", practice: "Jiu-Jitsu", summary: "Arms extend to push the knee or hips away.", moveIds: ["kob-far-side-armbar"] },   // NEW
    { id: "bjj-kob-collar", label: "Collar grips set", practice: "Jiu-Jitsu", summary: "Both hands in the collar (gi).", moveIds: ["baseball-bat-choke"] },                          // NEW
    { id: "bjj-kob-mount", label: "Mount", practice: "Jiu-Jitsu", summary: "Bottom turns away; climb over.", moveIds: ["mount"] }
  ],
  edges: [
    { fromNodeId: "bjj-kob-pressure", toNodeId: "bjj-kob-arm-push", trigger: "The bottom player pushes your knee with the far arm.", label: "Far-side armbar", kind: "attack", moveId: "kob-far-side-armbar" },        // B19 70%
    { fromNodeId: "bjj-kob-pressure", toNodeId: "bjj-kob-arm-push", trigger: "The bottom player pushes away with the near arm extended.", label: "Near-side straight armbar", kind: "attack", moveId: "side-control-straight-armbar" }, // B20 65%
    { fromNodeId: "bjj-kob-pressure", toNodeId: "bjj-kob-collar", trigger: "Both collar grips land while the knee keeps them flat.", label: "Baseball-bat choke", kind: "attack", moveId: "baseball-bat-choke" },     // B19 65%
    { fromNodeId: "bjj-kob-pressure", toNodeId: "bjj-kob-mount", trigger: "The bottom player turns away and the hip line opens.", label: "Climb to mount", kind: "transition", moveId: "mount" }                       // B27 65%
  ]
}
```

### 7.5 Extension to `bjj-closed-guard-chain`

```ts
// add node
{ id: "bjj-posted-arm", label: "Posted arm on hip bump", practice: "Jiu-Jitsu", summary: "The hip bump is stopped by a hand posted behind; the arm is now isolated.", moveIds: ["guard-kimura", "guillotine-choke"] }, // NEW ids
// add edges
{ fromNodeId: "bjj-situp-lane", toNodeId: "bjj-posted-arm", trigger: "The opponent posts a hand on the mat to stop the hip bump.", label: "Kimura the posted arm", kind: "transition", moveId: "guard-kimura" },            // B1, B2, B3 85%
{ fromNodeId: "bjj-situp-lane", toNodeId: "bjj-posted-arm", trigger: "The opponent drives forward into you to stop the hip bump.", label: "Guillotine the forward lean", kind: "transition", moveId: "guillotine-choke" }, // B3 75%
{ fromNodeId: "bjj-arm-split", toNodeId: "bjj-arm-split", trigger: "The triangle is defended by posture and the arm stays isolated.", label: "Switch to omoplata", kind: "transition", moveId: "omoplata" }                  // B11 60%  NEW id
```

Also **delete** the edge `bjj-closed-guard-bottom → bjj-top-after-sweep` "Butterfly sweep to top" (E5). It moves to §7.3.

### 7.6 `judo-tachi-to-newaza-chain` (smaller; lower confidence)

```ts
{
  id: "judo-tachi-to-newaza-chain",
  title: "Judo Throw-To-Groundwork Transitions",
  practice: "Judo",
  summary: "Keep the grip through the landing and go straight into a lock or pin.",
  rootNodeId: "judo-throw-landing",
  nodes: [
    { id: "judo-throw-landing", label: "Throw lands without ippon", practice: "Judo", summary: "Uke lands on the side or back; tori still holds the sleeve.", moveIds: ["tomoe-nage"] },
    { id: "judo-transition-arm", label: "Arm still gripped", practice: "Judo", summary: "Grip above the elbow is kept through the fall.", moveIds: ["juji-gatame"] }
  ],
  edges: [
    { fromNodeId: "judo-throw-landing", toNodeId: "judo-transition-arm", trigger: "Tomoe-nage lands with the sleeve grip above the elbow still held.", label: "Roll into juji-gatame", kind: "attack", moveId: "juji-gatame" } // S21 65%, S22 60%
  ]
}
```

---

## 8. Proposed data changes (paste-ready `DecisionBranch` / `DecisionView` / relationship snippets)

Each line carries `// source confidence`. Nothing here is applied.

### 8.1 `osoto-gari` — append to `decisionView.branches`

```ts
{ cue: "step", trigger: "Uke steps back with the attacked leg to escape the reap.", action: "Switch to Ashi-guruma (or Harai-goshi) across the retreating leg.", moveId: "ashi-guruma", leadsTo: "Forward-corner throw off the retreat." }, // S7 60%  NEW id ashi-guruma
{ cue: "step", trigger: "Uke steps back with the non-attacked leg, preparing osoto-gaeshi.", action: "Follow with Kosoto-gake on the stepping heel (nidan).", moveId: "kosoto-gake", leadsTo: "Rear-corner trip before the counter lands." }, // S7 55%  NEW id kosoto-gake
{ cue: "ankle", trigger: "Uke moves all the weight off the attacked leg.", action: "Switch to left Sasae Tsurikomi Ashi.", moveId: "sasae-tsurikomi-ashi", leadsTo: "Ankle block in the new direction." }, // S7 55%
{ cue: "block", trigger: "Uke tries tani-otoshi against your osoto.", action: "Hook Ouchi-gari to stop the counter and stay on top.", moveId: "ouchi-gari", leadsTo: "Tori lands on top instead of being countered." }, // S7 55%
```
Relationships: `counteredByIds` (If defended) → `["ashi-guruma", "kosoto-gake", "sasae-tsurikomi-ashi"]` [S7, 55–60%].

### 8.2 `uchi-mata` — new `decisionView`

```ts
decisionView: {
  title: "Uchi-mata decision view",
  fromPosition: "Standard grip with uke drawn forward onto the toes",
  actionPotential: "Uke either rises onto the toes, drops the hips to block, or reads the leg and voids it.",
  branches: [
    { cue: "step", trigger: "Uke is pulled forward onto the toes after a small-reap threat.", action: "Attack Uchi-mata.", leadsTo: "Forward-corner throw." }, // S11 70%
    { cue: "block", trigger: "Uke drops the hips and blocks the lift.", action: "Switch to Ouchi-gari on the standing leg.", moveId: "ouchi-gari", leadsTo: "Rear throw off the block." }, // S11 70%
    { cue: "transition", trigger: "The leg is blocked but uke keeps forward momentum.", action: "Change to Harai-goshi on the same line.", moveId: "harai-goshi", leadsTo: "Same-direction renraku finish." }, // S11 70%
    { cue: "wide-base", trigger: "Uke squats low and stays square to block.", action: "Drop for Sumi-gaeshi or Tani-otoshi.", moveId: "sumi-gaeshi", leadsTo: "Sacrifice throw off the low block." } // S11 65%  NEW id sumi-gaeshi
  ],
  fallback: "If uke reads the leg and steps aside, expect uchi-mata-sukashi; reset grips rather than re-swinging."
}
```
Relationships: `setupForIds` unchanged. `followUpIds` (Follows from) → `["kouchi-gari", "kosoto-gari", "ouchi-gari"]` [S11, 70%]. `counteredByIds` (If defended) → `["ouchi-gari", "harai-goshi"]`.

### 8.3 `kouchi-gari` — new `decisionView`

```ts
decisionView: {
  title: "Kouchi-gari decision view",
  fromPosition: "Standard grip at close range with uke's foot reachable inside",
  actionPotential: "The reap forces a step; the step decides the follow-up.",
  branches: [
    { cue: "step", trigger: "Uke's weight is on the near heel and the foot is reachable.", action: "Reap Kouchi-gari.", leadsTo: "Rear-corner throw." },
    { cue: "transition", trigger: "Uke pulls the foot back and then comes forward to recover.", action: "Turn in for Seoi-nage on the recovery.", moveId: "seoi-nage", leadsTo: "Shoulder throw on uke's forward step." }, // S9 75%
    { cue: "step", trigger: "Uke steps back from the reap and stays heavy on the heels.", action: "Follow with Ouchi-gari.", moveId: "ouchi-gari", leadsTo: "Big inner reap off the retreat." }, // S10 65%
    { cue: "lateral", trigger: "Uke lifts the reaped foot and the other heel is exposed outside.", action: "Switch to Kosoto-gari.", moveId: "kosoto-gari", leadsTo: "Outer heel reap." } // S10 65%
  ],
  fallback: "Watch for kouchi-gaeshi; a half-hearted reap gets countered."
}
```
`setupForIds: ["seoi-nage", "uchi-mata"]` [S9, S11].

### 8.4 `deashi-harai` · `okuriashi-harai` · `hiza-guruma`

```ts
// okuriashi-harai: append
{ cue: "ankle", trigger: "The sweep is late and uke's foot has already planted.", action: "Switch to Sasae Tsurikomi Ashi on the planted ankle.", moveId: "sasae-tsurikomi-ashi", leadsTo: "Ankle block on the planted foot." }, // S8 55%
{ cue: "block", trigger: "Uke pulls the targeted foot back and your sweep finds air.", action: "Switch to Kosoto-gari on the retreating heel.", moveId: "kosoto-gari", leadsTo: "Outer heel reap." }, // S8 55%
// hiza-guruma: append
{ cue: "lateral", trigger: "Uke steps through with the other leg after the knee block.", action: "Follow with Okuriashi-harai.", moveId: "okuriashi-harai", leadsTo: "Both feet swept together." }, // S8 55%
```
Counters (once stub moves exist): `tsubame-gaeshi.counterToIds = ["deashi-harai", "okuriashi-harai"]` [S14, S4, 80–85%].

### 8.5 BJJ closed guard

```ts
// hip-bump-sweep: append (and consider replacing b2's moveId)
{ cue: "block", trigger: "The opponent posts a hand on the mat to stop the hip bump.", action: "Figure-four the posted arm for the Kimura.", moveId: "guard-kimura", leadsTo: "Shoulder-lock finish or sweep if they roll." }, // B1, B2, B3 85%
{ cue: "transition", trigger: "The opponent drives forward into you to stop the bump.", action: "Wrap the neck for the Guillotine.", moveId: "guillotine-choke", leadsTo: "Front choke finish." }, // B3 75%
// closed-guard: append
{ cue: "block", trigger: "The hip bump is stopped by a posted arm.", action: "Switch to the Kimura on the posted arm.", moveId: "guard-kimura", leadsTo: "Shoulder lock from guard." }, // B1–B3 85%
// scissor-sweep: append
{ cue: "block", trigger: "The scissor is blocked and the gripped arm stays extended.", action: "Swing the leg over for the armbar on the gripped arm.", moveId: "closed-guard-armbar", leadsTo: "Arm isolation from the failed sweep." }, // B21 60%
// triangle-choke: append
{ cue: "posture-up", trigger: "The opponent postures and stacks before the triangle is tight.", action: "Switch to the Omoplata on the trapped arm.", moveId: "omoplata", leadsTo: "Shoulder lock or sweep." }, // B11 60%, B28
```
Relationship fixes: `closed-guard.setupForIds` add `"guard-kimura", "guillotine-choke"`. Remove `butterfly-sweep` (E5).

### 8.6 BJJ passing / top control

```ts
// knee-cut-pass: append
{ cue: "block", trigger: "The bottom player builds a knee shield across your hips.", action: "Switch to the Leg Drag.", moveId: "leg-drag", leadsTo: "Angle pass around the shield." }, // B9 70%
{ cue: "arm-split", trigger: "The bottom player wins the underhook and starts to wrestle up.", action: "Back out, re-pummel, and flatten with crossface before cutting again.", leadsTo: "Re-established upper-body control." }, // B7, B8 60%
// leg-drag: append
{ cue: "transition", trigger: "The opponent turns to turtle to avoid the pin.", action: "Reach under the armpit and roll them for Kimura from Turtle.", moveId: "kimura-from-turtle", leadsTo: "Kimura or armbar off the turnover." }, // O
// knee-on-belly: replace b2 with
{ cue: "block", trigger: "The bottom player pushes your knee with the far arm.", action: "Spin to the Far-Side Armbar.", moveId: "kob-far-side-armbar", leadsTo: "Armbar finish." }, // B19 70%
{ cue: "arm-split", trigger: "The bottom player pushes away with the near arm straight.", action: "Attack the near-side straight armbar.", moveId: "side-control-straight-armbar", leadsTo: "Straight-arm finish." }, // B20 65%
{ cue: "transition", trigger: "Both collar grips land while the knee keeps them flat.", action: "Finish the Baseball-Bat Choke.", moveId: "baseball-bat-choke", leadsTo: "Choke finish." }, // B19 65%
// americana-from-mount: new decisionView
decisionView: {
  title: "Mounted Americana decision view",
  fromPosition: "Mount with the near wrist pinned and the elbow bent",
  actionPotential: "The defender keeps the arm bent or straightens it to escape the bend.",
  branches: [
    { cue: "arm-split", trigger: "The wrist stays pinned and the elbow stays bent.", action: "Paint-brush the Americana.", leadsTo: "Shoulder-lock finish." }, // B5 75%
    { cue: "transition", trigger: "The defender straightens the arm to escape the bend.", action: "Switch to the Mounted Armbar.", moveId: "mounted-armbar", leadsTo: "Straight-arm finish." } // B5 80%
  ],
  fallback: "If the wrist frees, return to stable mount control."
}
// side-control-kimura: new decisionView
decisionView: {
  title: "Side-control kimura decision view",
  fromPosition: "Side control with a figure-four on the near arm",
  actionPotential: "The defender grips their own belt/leg or straightens the arm.",
  branches: [
    { cue: "arm-split", trigger: "The arm stays bent behind the back.", action: "Finish the Kimura.", leadsTo: "Shoulder-lock finish." }, // B4 70%
    { cue: "transition", trigger: "The defender straightens the arm to escape the rotation.", action: "Keep the grip and switch to the straight armbar.", moveId: "side-control-straight-armbar", leadsTo: "Armbar finish." } // B6 70%
  ]
}
```

### 8.7 Escapes, back, kesa

```ts
// elbow-escape: append
{ cue: "transition", trigger: "The knee is back inside and you have half guard with an underhook.", action: "Insert the second hook and sit up for the Butterfly Sweep.", moveId: "butterfly-sweep", leadsTo: "Sweep back to top." }, // B23 70%
// kesa-gatame: append (uke's escapes become tori's reads)
{ cue: "wide-base", trigger: "Uke bridges straight up to roll you over the head side.", action: "Keep the head lifted and widen the base with the free leg.", leadsTo: "Pin held; bridge loses power." }, // S18 70%, S19
{ cue: "transition", trigger: "Uke pulls the trapped elbow out and turns toward your back.", action: "Thread the far leg and switch to the Kesa Kneebar.", moveId: "kesa-kneebar", leadsTo: "Leg-lock counter to the back-take." }, // S18 65% trigger, O action
// kimura-from-turtle: change b1 moveId
moveId: "juji-gatame" // O: "throw your legs over for an armbar"
```

### 8.8 New move stubs needed (minimum fields; content to be written later)

| id | name / japaneseName | practice | section / family / category | Key relationships | Source |
|---|---|---|---|---|---|
| `uchi-mata-sukashi` | Inner Thigh Void / Uchi-mata-sukashi | Judo | Nage-waza / Te-waza / Throw | `counterToIds: ["uchi-mata"]` | S1, S12 80% |
| `osoto-gaeshi` | Large Outer Reap Counter / Osoto-gaeshi | Judo | Nage-waza / Ashi-waza / Throw | `counterToIds: ["osoto-gari"]` | S13 85% |
| `tsubame-gaeshi` | Swallow Counter / Tsubame-gaeshi | Judo | Nage-waza / Ashi-waza / Throw | `counterToIds: ["deashi-harai", "okuriashi-harai"]` | S14 85% |
| `kouchi-gaeshi` | Small Inner Reap Counter / Kouchi-gaeshi | Judo | Nage-waza / Ashi-waza / Throw | `counterToIds: ["kouchi-gari"]` | S16 80% |
| `ouchi-gaeshi` | Large Inner Reap Counter / Ouchi-gaeshi | Judo | Nage-waza / Ashi-waza / Throw | `counterToIds: ["ouchi-gari"]` | S17 80% |
| `harai-goshi-gaeshi` | Sweeping Hip Counter / Harai-goshi-gaeshi | Judo | Nage-waza / Ashi-waza / Throw | `counterToIds: ["harai-goshi"]` | S15 80% |
| `ushiro-goshi` | Rear Hip Throw / Ushiro-goshi | Judo | Nage-waza / Koshi-waza / Throw | `counterToIds: ["harai-goshi", "ouchi-gari", "o-goshi"]` | S4, S6 70% |
| `utsuri-goshi` | Changing Hip Throw / Utsuri-goshi | Judo | Nage-waza / Koshi-waza / Throw | `counterToIds: ["koshi-guruma", "harai-goshi"]` | S5, S6 55% |
| `ashi-guruma` | Leg Wheel / Ashi-guruma | Judo | Nage-waza / Ashi-waza / Throw | `followUpIds: ["osoto-gari"]` | S7 60%; on staging list |
| `kosoto-gake` | Small Outer Hook / Kosoto-gake | Judo | Nage-waza / Ashi-waza / Throw | `followUpIds: ["osoto-gari"]` | S7 55%; on staging list |
| `sumi-gaeshi` | Corner Reversal / Sumi-gaeshi | Judo | Nage-waza / Ma-sutemi-waza / Throw | `followUpIds: ["uchi-mata"]`, `counterToIds: ["seoi-nage"]` | S11, S5 55–65% |
| `yoko-shiho-gatame` | Side Four-Corner Hold / Yoko-shiho-gatame | Judo | Katame-waza / Osaekomi-waza / Hold-down | fixes E7 | S24 85% |
| `guard-kimura` | Kimura from Guard | Jiu-Jitsu | Submissions / Closed guard / Arm lock | `fromPositionIds: ["closed-guard"]`, `followUpIds: ["hip-bump-sweep"]` | B1–B3, B26 85% |
| `guillotine-choke` | Guillotine Choke | Jiu-Jitsu | Submissions / Closed guard / Choke | `followUpIds: ["hip-bump-sweep"]` | B3, B26 75% |
| `omoplata` | Omoplata | Jiu-Jitsu | Submissions / Closed guard / Arm lock | `followUpIds: ["triangle-choke"]` | B11 60% |
| `kob-far-side-armbar` | Far-Side Armbar from Knee on Belly | Jiu-Jitsu | Submissions / Knee on belly / Arm lock | `fromPositionIds: ["knee-on-belly"]` | B19 70% |
| `baseball-bat-choke` | Baseball-Bat Choke | Jiu-Jitsu | Submissions / Knee on belly / Choke | `fromPositionIds: ["knee-on-belly", "side-control"]` | B19 65% |

(That is 17 rows. Three are optional: `utsuri-goshi`, `sumi-gaeshi`, and `omoplata` sit at ≤60% confidence. The core set is 14.)

Ippon-seoi-nage is also missing; it is on the staging list, and the owner's "Sai onogi" note points to it. It is not proposed here because no combination source was found beyond S6 (ippon-seoi countered by uki-waza).

### 8.9 NOT recommended for paste: unsourced ideas (need verification)
- Rear-naked-choke defended → armbar from back / bow-and-arrow choke (gi).
- Mount: bottom pushes chest with straight arms → mounted armbar (the classic trigger; no source fetched).
- Butterfly sweep defended with a whizzer → hook sweep to the other side.
- Triangle defender stacks → hitchhiker or overhead escape for the *defender's* side of the app.
- Super-chill family: find the original instructor video for each branch.

---

## 9. Open questions for Geoffrey

1. **E1 field semantics.** Rename `followUpIds` → `followsFromIds` and `counteredByIds` → `ifDefendedIds`, then add a real `counteredByIds`? Or change the UI labels instead? (§6)
2. **Okuri-eri-jime vs. kata-juji-jime.** Your class "cross-collar choke" was done from the front/top. Okuri-eri-jime is normally a rear choke. Please ask your instructor which one it was. (E8)
3. **Kaeshi-waza in scope?** Do you want the counter-throw layer (§7.1, 8–11 new moves), or keep the app attack-only for now?
4. **Non-Kodokan counter lists.** Go-no-sen and the Tani/Otani list disagree with each other in places. Should the app cite them at all, or only Kodokan-named kaeshi-waza (S1)?
5. **Judo-legal flags.** Kesa leg Americana and the kesa kneebar are not legal in judo competition (shoulder lock / leg lock) [I 70%]. Add a safety note, or move them to `practice: "Jiu-Jitsu"` only?
6. **Defender's-eye branches.** Several clusters model only the attacker. Do you want opponent-side branches, e.g. "bottom player builds knee shield" as its own node, or only as triggers on the attacker's page (the approach used in §8)?
7. **Super-chill / paper-cutter / crucifix / wrist-lock.** Which instructor or video are these from? There is no independent source, so they stay ⚠️ until one is linked.
