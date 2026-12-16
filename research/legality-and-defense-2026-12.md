# Legality and defender-side branches: research, 2026-12

*Research only. Nothing in `data/`, `lib/` or the app was changed. Written 2026-12-16 for Geoffrey's review. It follows `research/flow-research-2026-12.md` and uses that document's source keys (S1–S24, B1–B28) where it cites them again.*

---

## 0. How to read this document

- **Tags:** **F** = found in a source, which is named next to the claim. **I** = my inference, with the reasoning given. **O** = from Geoffrey's own notes.
- **Confidence %:** how likely the claim is right as written. I cap it at **85%** when I read a source only through a search excerpt and never opened it in full, and at **90%** when I read the rule text myself.
- **Status values in the legality matrix:**
  - `legal`
  - `illegal`
  - `restricted`: legal in some divisions or under some conditions. The `illegalFor` list says which.
  - `n/a`: the technique needs a gi and the event is no-gi.
- **"Attacker" and "defender" in this document.**
  - The **attacker** is the player doing the move a decision view is named after. In a flow cluster, it is the player whose view the cluster's root node takes. That player is the cluster's **protagonist**.
  - The **defender** is the other player.
  - In the escape clusters and escape decision views, the protagonist is the player on the bottom. So there, a "defender" branch is the top player's counter. Section 4.1 explains why the side is defined this way.
- **New move ids** that don't exist yet are marked `// NEW` and listed in §4.2. Paste the stubs first, or the app's dangling-reference check will flag those ids.

---

## 1. Summary

### 1.1 What matters most (ranked)

1. **Several of the app's moves are illegal in judo (F, 90%).**
   - `kesa-kneebar` and `cross-side-wrist-lock` are illegal under IJF rules: only the elbow may be locked [J1 D1.1; J4].
   - `omoplata` is **unclear** in judo (50%): it is a shoulder lock and not on the Kodokan list.
   - `kesa-leg-americana` is probably legal as an ude-garami variant, but a referee could read it as a shoulder crank (60%).
   - `kesa-kneebar` and `kesa-leg-americana` carry `alsoPracticedIn: Judo` and sit in `judo-newaza-control-chain`, so a judo student studying that cluster is shown a kneebar that disqualifies.
   - The wrist lock and the omoplata are BJJ-only in the data, so for them the judo status is only a note.
2. **Judo kids' rules aren't set by the IJF (F, 65%).** The IJF writes no rules below cadet (U18). National federations commonly ban chokes under about 13 and armlocks under about 16 [J4]. The matrix covers the IJF senior and cadet rules and notes where national rules differ.
3. **IBJJF juvenile and white-belt restrictions bite on four app moves (F, 80%; two independent copies of the table agree) [I1; I2; I3]:**
   - `cross-side-wrist-lock` is illegal at 4–15, at 16–17 (every belt), and for adult and master white belts.
   - `kesa-kneebar` is legal only at brown and black belt.
   - The arm triangle (`kesa-head-and-arm-choke`), triangle pulling the head, frontal guillotine, Ezekiel and omoplata are illegal at 4–15.
   - From **1 January 2027** the straight foot lock becomes illegal for white belts and every 16–17-year-old. No app move is affected, but it is worth a note [I4].
4. **Judo leg grabs have changed many times. The current rule took effect for the 2025–2028 cycle (F, 90%) [J1; J3]:**
   - Gripping under the belt down to the top of the inner thigh is allowed.
   - Below that line, any leg grab, trouser grip or hook with the hand is shido, every time. Three shido is hansoku-make.
   - The full timeline is in §3.2.7.
5. **ADCC has two different rulebooks (F, 90%) [A1; A2]:**
   - The professional events (World Championship and Trials) allow every leg lock and wrist lock. They allow slams only to escape a submission.
   - The ADCC Opens (amateur) ban slams everywhere. They ban scissor takedowns everywhere except adult advanced. They ban heel hooks for kids, teens and masters below advanced.
6. **Defender-side branches.** For each of the 13 clusters and each of the 33 decision views, §4 has paste-ready branches for the defender. I recommend one optional field, `side?: "attacker" | "defender"`, on `DecisionBranch` and `PositionFlowEdge`. A missing value means attacker, so no existing data has to change.
7. **11 new defensive moves are needed** (§4.2). Most are BJJ escapes:
   - armbar hitchhiker, armbar stack, triangle defense;
   - kimura defense, guillotine defense;
   - knee-on-belly escape, north-south escape;
   - closed-guard break, omoplata defense;
   - turtle, which is a position;
   - kesa-gatame escape, for judo and BJJ.
   - Three judo counters stay optional: `uchi-mata-gaeshi`, `ura-nage` and a hip-block concept.
8. **"Super-chill" (Q7) is most likely Henry Akins's name (55%).** Akins teaches in Rickson Gracie's lineage. His *Cross Side Domination* course is listed as teaching the "Super Chill Position" together with the paper cutter, kimuras and wrist locks [K1; K2], which is the same group of moves the app clusters around it. It is not a standard named position. The standard name is side control (cross-side), in the yoko-shiho family.

### 1.2 Decisions for Geoffrey

See §6 for the full list. The big ones:

- **(a)** Should a judo cluster keep a move that judo makes illegal (`kesa-kneebar`), with a warning badge? Or should the move move to a BJJ cluster?
- **(b)** Should the legality data live in a separate `data/legality.ts` (recommended) or on each `Move`?
- **(c)** Should the side be a field on branches and edges (recommended), or should each move get a second `defenseView`?
- **(d)** Should judo defensive concepts (hip block, stepping around) become moves, or stay as `action` text with no `moveId`?

### 1.3 Counts

- **Legality matrix:**
  - 78 moves × 5 rule sets = **390 entries**, all paste-ready.
  - Totals by status: **331 legal**, **45 restricted**, **2 illegal**, **12 n/a**.
  - By rule set:
    - IJF: 67 legal / 9 restricted / 2 illegal.
    - IBJJF gi: 66 legal / 12 restricted.
    - IBJJF no-gi: 62 legal / 12 restricted / 4 n/a.
    - ADCC pro: 73 legal / 1 restricted / 4 n/a.
    - ADCC open: 63 legal / 11 restricted / 4 n/a.
- **Defender side:**
  - **50 new defender edges**, across all 13 clusters, with **11 new nodes**.
  - **61 new defender branches**, across all 33 decision views. 18 of the 111 new edges and branches are at 55% confidence or lower.
  - **4 existing edges** that are already defender-side, to re-tag.
  - **11 new move stubs**, plus 3 optional.
- **Sources:** 16 rule sources, 16 defense-technique sources and 2 for super-chill, plus the earlier doc's S/B keys. One rule source was read in full, the IJF rulebook text (J1). Two more were read in full as tables, the ADCC rules (A1) and the ADCC grid (A2). The IBJJF table is given as row names (I1), and its cell values come from two independent copies (I2, I3).

---

## 2. Sources

Rules

- **J1**: IJF Sport and Organisation Rules, Refereeing Rules section (2025–2028 cycle text; includes yuko and the referee-age line "Olympic cycle 2025-2028"). Copy hosted with an April 2026 event: https://files.trackie.com/uploads/event/2026-04-20-06-43-18-1174360545-540778.pdf. **I extracted the full text and read the relevant articles: 9(7), 10, 15, 18.1.2, 18.1.4, 18.2.1, 18.2.2.**
- **J2**: IJF SOR, version 21.01.2026: https://78884ca60822a34fb0e6-082b8fd5551e97bc65e327988b444396.ssl.cf3.rackcdn.com/up/2026/07/IJF_SOR_Refereeing_Rules_Versi-1784287698.pdf. **Not read: the file is over 10 MB, too large to fetch.** I am assuming J1 matches it on the articles cited, at 75% confidence. A search excerpt quoted the same leg-grab wording (Art. 18.1.2 point 19/20).
- **J3**: IJF news, "Judo presents the new rules", 13 Dec 2024 (rules from Paris Grand Slam 2025): https://www.ijf.org/news/show/judo-presents-the-new-rules
- **J4**: Wikipedia, "Judo rules" (prohibitions; leg-grab dates 2010 and 9 Feb 2013; typical national age limits): https://en.wikipedia.org/wiki/Judo_rules
- **J5**: IJF *Detailed Explanation of the Judo Refereeing Rules*, 25 Mar 2023, p.18 (leg entanglement) and p.19 (leg grabbing): https://rules.ijf.org/page-19
- **J6**: 2026 IJF Referee Seminar, Lima: recap, search excerpt only: https://assets.contentstack.io/v3/assets/blteb7d012fc7ebef7f/blt2a79b6d79a22db96/6aac03ba11ab8802955b96b2/2026_IJF_Referee_Seminar_Lima_Recap.docx.pdf
- **J7**: Peer-reviewed Japanese study on the 2010 revision, cited via search excerpt ("hansoku-make for the first offence"): https://jair.repo.nii.ac.jp/record/2003240/files/SDK0032-zenbunpu.pdf
- **J8**: JudoInside, "IJF publish new rules for this Olympic period" (leg grab: "first by shido and secondly by hansoku-make"; I could not see the date, but by content it is the 2017/18 cycle): https://www.judoinside.com/news/1808/IJF_Publish_new_rules_for_this_Olympic_period
- **I1**: IBJJF "Technical fouls & illegal moves by age and category", dated 2024-01-01. I extracted the row names and column headings; the grid ticks are images.
  - Rows used: 4 Ezekiel, 5 frontal guillotine, 6 omoplata, 7 triangle pulling head, 8 arm triangle, 9 kidney or rib squeeze in closed guard, 10 wrist lock, 12–15 slicers / kneebar / toe hold, 17 heel hook, 19 knee reaping, 21 slam, 23 scissor takedown, 26 suplex onto the head.
  - https://www.ibjjf.com/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcE1WIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--e13c15f6e568323ecea8ef21a102b726067a4540/20240101_GolpesProibidos_EN.pdf
- **I2**: GrappleFlows, "Legal BJJ techniques by belt" (IBJJF grid as text, valid until 31 Dec 2026): https://grappleflows.com/bjj-legal-techniques
- **I3**: JitsAI, "IBJJF rule changes 2027" (2027 grid as text; cites rule 6.2.3 N): https://www.jitsai.com/ibjjf-rule-changes-2027/
- **I4**: BJJ Radar, "IBJJF rule changes 2027" (13 changes; announced 13 Nov 2026, effective 1 Jan 2027): https://www.bjj-radar.com/blog/ibjjf-rule-changes-2027
- **B-LL**: BJJEE, "Where and when are leg locks allowed in BJJ" (no-gi heel hooks and reaping for adult brown and black belts since 2021; masters excluded): https://www.bjjee.com/articles/where-and-when-are-leg-locks-allowed-in-bjj/
- **A1**: ADCC Rules and Regulations, file `ADCC_Rules_2026_9-24-26.pdf` (pro rules, plus the Opens North & South America division lists). **Text extracted and read.** https://cdn.shopify.com/s/files/1/0679/7950/9959/files/ADCC_Rules_2026_9-24-26.pdf?v=1790277402
- **A2**: "ADCC Opens Legal Techniques by Division" grid, updated 2/4/2026. **Text extracted.** The X counts per row match A1's division lists, which is how I placed them. https://cdn.shopify.com/s/files/1/0679/7950/9959/files/2026_Grid_ADCC_Legal_Techs_b.pdf?v=1770309226
- **A3**: BJJEE, "ADCC bans slams, kani basami takedowns from open tournaments" (April 2025): https://www.bjjee.com/bjj-news/adcc-bans-slams-kani-basami-takedowns-from-open-tournaments/

Defense technique (new)

- **D1**: BJJ Fanatics, "The hitchhiker armbar escape": https://bjjfanatics.com/blogs/news/the-hitchhiker-armbar-escape
- **D2**: Grapplearts, armbar-escape article (hitchhiker from closed guard → stack): https://www.grapplearts.com/?p=24832
- **D3**: Grapplearts, "Countering the kimura" (5 counters): https://www.grapplearts.com/5-kimura-counters/
- **D4**: DigitSu, "Kimura defense" (user-generated; low weight): https://digitsu.com/t/kimura-defense
- **D5**: Grapplearts, "Breaking closed guard": https://www.grapplearts.com/breaking-closed-guard/
- **D6**: BJJ Fanatics, "Breaking the closed guard on your knees vs standing": https://bjjfanatics.com/blogs/news/breaking-the-closed-guard-on-your-knees-vs-standing
- **D7**: BJJ Fanatics, "Escaping knee on belly": https://bjjfanatics.com/blogs/news/escaping-knee-on-belly
- **D8**: BJJ Fanatics, "Lachlan Giles's knee-on-belly escapes": https://bjjfanatics.com/blogs/news/lachlan-giles-s-knee-on-belly-escapes
- **D9**: BJJ Fanatics, "Defending the leg drag pass": https://bjjfanatics.com/blogs/news/defending-the-leg-drag-pass
- **D10**: BJJEE, "Easy concepts for defending the leg drag": https://www.bjjee.com/articles/easy-concepts-for-defending-the-leg-drag-and-all-other-guard-passes/
- **D11**: BJJ Fanatics, "How to effectively use the omoplata" (forward roll is the most common defense): https://bjjfanatics.com/blogs/news/how-to-effectively-use-the-omoplata
- **D12**: DigitSu, "North-south choke defense" (user-generated): https://digitsu.com/t/north-south-choke-defense
- **D13**: Evolve MMA, "BJJ 101: Side control" (block the hip; switch to north-south or kesa): https://evolve-mma.com/blog/bjj-101-side-control/
- **D14**: Grapplearts, "How to escape side control": https://www.grapplearts.com/how-to-escape-side-control/
- **D15**: *The Handbook of Judo* (table of contents shows "Block to Uchi Mata", "Block to Ippon Seoi Nage" and "Block to Harai Goshi"). Contents not read. https://www.scribd.com/doc/124852427/44270206-the-Handbook-of-Judo
- **D16**: MMA.tv forum, "Good counter to the elbow push escape??" (forum; low weight): https://forums.mixedmartialarts.com/t/good-counter-to-the-elbow-push-escape/2837636

Super-chill (Q7)

- **K1**: BJJ More listing, Henry Akins, *Cross Side Domination* (lists "Super Chill Position", paper cutter, kimuras, wrist locks): https://bjjmore.com/cross-side-domination-akins/
- **K2**: Evolve MMA, "Hidden Jiu-Jitsu: The genius of Henry Akins" (Rickson Gracie black belt): https://evolve-mma.com/blog/hidden-jiu-jitsu-the-genius-of-henry-akins/

---

## 3. Legality

### 3.1 Rule sets covered

| Key | What it is | Edition used | Divisions |
|---|---|---|---|
| `ijf` | IJF judo (World Tour, Olympics) | 2025–2028 cycle text (J1). The 21.01.2026 version (J2) was not read. | Senior / junior. Cadet (U18) differences go in the notes. |
| `ibjjf-gi` | IBJJF gi | 2024 table (I1) with grid values from I2. 2027 changes from I3 / I4. | 4–12, 13–15, 16–17, white, blue, purple, brown, black. Masters follow their belt. |
| `ibjjf-nogi` | IBJJF no-gi | Same table. Adult brown and black no-gi has its own column. | Same; masters brown and black use the gi column. |
| `adcc-pro` | ADCC World Championship and Trials | A1, 24 Sep 2026 | Adult (Trials and Worlds) |
| `adcc-open` | ADCC Opens, North and South America (amateur) | A1 division lists + A2 grid, updated 4 Feb 2026 | kids 4–12; teens 13–14; teens 15–17; adults; masters 30+. Each split into beginner / intermediate / advanced. |

**Not covered:**
- National judo federations' youth rules. Only typical limits are noted [J4, 65%].
- Other BJJ bodies, such as UAEJJF/AJP, NAGA, SJJIF and CJI.
- If Geoffrey competes under one of these, add it as another `ruleset` value.

### 3.2 The specific questions

#### 3.2.1 Kesa leg Americana (`kesa-leg-americana`)
- **IJF: restricted or unclear, 60%.**
  - The IJF allows locks on the elbow only [J1 D1.1, "Apart from the elbow joint…"; J4] (F, 90%).
  - Ude-garami (the Americana) is a Kodokan kansetsu-waza classed as an elbow lock [S1] (F, 85%). So the leg-assisted version should be legal while the lever acts on the elbow (I, 60%).
  - It is **not** the banned *ashi-garami*. That is a separate Kodokan lock, listed by name as hansoku-make in Art. 18.2.2(4) [J1] (F, 90%).
  - Risk: a referee may read the hip-extension finish as a shoulder crank (I, 55%).
- **IBJJF, all divisions: legal.** The bent-arm lock is on no illegal list [I1; I2] (F, 80%).
- **ADCC: legal.** The grid lists "Americana (w/ arms or legs…)" as legal for every division [A2] (F, 90%).

#### 3.2.2 Kesa kneebar (`kesa-kneebar`)
- **IJF: illegal**, because it is not an elbow lock [J1 D1.1; J4] (F, 90%).
  - The penalty isn't written as a named item. I read it as Art. 18.2.2(7), any action that may injure, which is direct hansoku-make (I, 60%).
- **IBJJF: legal only for brown and black belts**, in gi and no-gi, adult and masters [I1 row 14; I2; I3; B-LL] (F, 85%).
  - Illegal for 4–12, 13–15, 16–17, white, blue and purple.
- **ADCC pro: legal** [A1, "Any Leg Lock"] (F, 90%).
- **ADCC open:** illegal for kids and teens at every level; legal for adults and masters [A1; A2] (F, 90%).

#### 3.2.3 Heel hooks
No app move is a heel hook, so this is context only.
- **IJF:** illegal (joint other than the elbow).
- **IBJJF gi:** illegal for every belt.
- **IBJJF no-gi:** legal only for adult brown and black belts, since 2021; masters are excluded [I1 row 17; I2; B-LL] (F, 85%).
- **ADCC pro:** legal [A1] (F, 90%).
- **ADCC open:** illegal for kids, teens, and masters at beginner and intermediate. Legal for adults at every level and for masters at advanced [A1; A2] (F, 90%).
- **Surprise:** heel hooks are legal for adult *beginners* at the Opens.

#### 3.2.4 Wrist locks for juveniles (`cross-side-wrist-lock`)
- **IBJJF:** illegal for 4–12, 13–15, 16–17 (every belt), and adult and master white belts. Legal from blue belt [I1 row 10; I2; I3] (F, 80%).
  - One secondary source says wrist locks are legal only from purple. Two table copies say blue, and I went with blue. Confidence that blue is correct: 75%.
- **IJF:** illegal at every age [J1 D1.1] (F, 90%).
- **ADCC open:** illegal for kids and teens at every level [A1; A2] (F, 90%).
- **ADCC pro:** legal [A1] (F, 90%).

#### 3.2.5 Kani-basami (scissor takedown)
Not an app move. It matters as the reason the app shouldn't add a flying-scissor entry.
- **IJF:** direct hansoku-make, for acts against the spirit of judo [J1 Art.18.2.2(2)] (F, 90%). Kawazu-gake [18.2.2(1)] is banned the same way.
- **IBJJF:** illegal in every division [I1 row 23; I2] (F, 85%).
- **ADCC open:** legal only for adult advanced. This took effect in April 2025 [A3; A1; A2] (F, 90%).
- **ADCC pro:** not listed as illegal in A1 (F, 75%; the absence of a rule is weaker evidence).

#### 3.2.6 Slamming from guard
This applies to the defender branch "top player stands up in closed guard".
- **IJF:** lifting a grounded opponent and forcing them back to the mat *without a judo technique* is direct hansoku-make [J1 Art.18.2.2(9)] (F, 90%).
  - Separately, squeezing the trunk with crossed legs (do-jime) is hansoku-make [18.2.2(3)] (F, 90%). That matters for anyone holding a closed guard in judo.
- **IBJJF:** a slam is illegal in every division [I1 row 21]. Standing up with the opponent in your guard is legal (F, 85%).
- **ADCC pro:** slamming is allowed only when you are locked in a submission. If the opponent lets go, you must let go of the slam. Slams are legal only at the Adult Trials and World Championships [A1] (F, 90%).
- **ADCC open:** slams are illegal everywhere. "Lifting opponent from guard", meaning standing up from inside closed guard, is illegal for kids, and for teens at beginner and intermediate [A1; A2] (F, 90%).

#### 3.2.7 Judo leg grabs: dated timeline

| Date | Rule | Penalty | Source | Confidence |
|---|---|---|---|---|
| 2010 (rules effective after the 2009 decision) | Direct leg grabs in tachi-waza banned. Grabs as part of a combination or counter were still allowed. | J7: hansoku-make for the first offence. Other sources say shido, then hansoku-make. | J4; J7 | Ban 85%; penalty 55% (sources disagree) |
| 9 Feb 2013 | Any touch of the legs with hands or arms in tachi-waza banned, combinations included | Hansoku-make, first offence | J4 (date); penalty from my memory of the 2013–16 rules | Date 85%; penalty 60% |
| 2017/2018 cycle (in force from 1 Jan 2018) | Ban kept | First offence shido, second hansoku-make | J8 (undated article; the date is my inference) | 60% |
| 2022–2024 | Ban kept | Shido each time; I have no primary text for this | — | 45% |
| From Paris Grand Slam, Feb 2025 (announced 13 Dec 2024) | Grips under the belt allowed **down to the top of the inner thigh**. Below that, hooking the legs with hand or arm, grabbing legs, gripping the trousers, or touching the leg is banned. Leg grips are allowed only in clear ne-waza. | Shido each time; 3 shido = hansoku-make | J3; J1 Art.18.1.2(8),(20) | 90% |
| 2026 Lima referee seminar | Clarifies that the leg-grab rules apply at the moment ne-waza turns back into tachi-waza | — | J6 (excerpt) | 70% |
| Japan, domestic | The All Japan Judo Federation was reported to be allowing some leg grabs in its own events | — | search excerpt, unverified | 40% |

**What this means for the app** (I, 80%):
- No move among the 78 needs a hand on the leg in tachi-waza.
- `leg-drag` and `knee-cut-pass` grip the legs, but only in ne-waza, which is allowed [J1 18.1.2(20)]. If uke stands up, it becomes tachi-waza and the grip is a shido.
- The banned family (morote-gari, kata-guruma with a leg grip, kuchiki-taoshi, sukui-nage) isn't in the app. If any of it is added, give it `ijf: illegal` with the date note above.

#### 3.2.8 Other rules worth a badge
- **Head-diving** in uchi-mata, harai-goshi, seoi-nage, tai-otoshi and similar is direct hansoku-make, but the athlete may continue in the competition [J1 18.2.1] (F, 90%).
- **Cadets:** using the head to throw or defend is shido; reverse seoi-nage scores nothing and is shido. Both are allowed for seniors from 2025 [J1 18.1.4(33–35); J3] (F, 90%).
- **Harai-goshi-gaeshi:** uke, from behind, may not reap tori's standing leg *from the inside*. That is hansoku-make [J1 18.2.2(6)] (F, 90%). The app's `harai-goshi-gaeshi` says "reap uke's supporting leg"; it must be done from the outside.
- **Legs round the neck without an arm** (triangle with no arm in) is mate and shido [J1 18.1.2(27)] (F, 90%).
- **Over-stretching the leg** during osaekomi, shime-waza or kansetsu-waza is shido [J1 18.1.2(25)] (F, 90%).
- **Jumping closed guard (IBJJF):** a serious foul for white belts now. From **1 January 2027** it is a severe foul, meaning disqualification, for under-15s and white belts [I1 note; I4] (F, 85%).
- **Guard pull at ADCC:** −1 point when it happens during points time, overtime or finals [A1; A2] (F, 90%). A failed `tomoe-nage` or `sumi-gaeshi` can be scored as one (I, 60%).

### 3.3 Matrix (all 78 moves)

`L` = legal, `R` = restricted (see the last column), `**I**` = illegal, `–` = n/a. The full note and rule reference for each cell is in the paste-ready code in §3.4.

| Move | IJF | IBJJF gi | IBJJF no-gi | ADCC pro | ADCC open | Key restriction |
|---|---|---|---|---|---|---|
| `tomoe-nage` | L | L | L | L | R | adcc-open: guard-pull penalty |
| `uchi-mata` | R | L | L | L | L | ijf: cadet (head use) |
| `harai-goshi` | R | L | L | L | L | ijf: cadet (head use) |
| `tai-otoshi` | R | L | L | L | L | ijf: cadet (head use) |
| `tsurikomi-goshi` | L | L | L | L | L | — |
| `okuriashi-harai` | L | L | L | L | L | — |
| `koshi-guruma` | L | L | L | L | L | — |
| `deashi-harai` | L | L | L | L | L | — |
| `kosoto-gari` | L | L | L | L | L | — |
| `kouchi-gari` | L | L | L | L | L | — |
| `hiza-guruma` | L | L | L | L | L | — |
| `sasae-tsurikomi-ashi` | L | L | L | L | L | — |
| `uki-goshi` | L | L | L | L | L | — |
| `osoto-gari` | L | L | L | L | L | — |
| `o-goshi` | L | L | L | L | L | — |
| `ouchi-gari` | L | L | L | L | L | — |
| `seoi-nage` | R | L | L | L | L | ijf: cadet (reverse seoi) |
| `kesa-gatame` | L | L | L | L | L | — |
| `kata-gatame` | L | L | L | L | L | — |
| `juji-gatame` | L | L | L | L | L | — |
| `half-guard-bottom` | L | L | L | L | L | — |
| `back-control` | L | L | L | L | R | adcc-open: kids-4-12, teens-13-14, teens-15-17 |
| `rear-naked-choke` | L | L | L | L | L | — |
| `closed-guard` | L | R | R | L | R | ibjjf-gi: 16-17 & white: jumping closed guard, 4-12/13-15/16-17/white: kidney squeeze; ibjjf-nogi: 16-17 & white: jumping closed guard, 4-12/13-15/16-17/white: kidney squeeze; adcc-open: kids/teens beg-int: closed guard off a takedown, masters: jumping closed guard |
| `scissor-sweep` | L | L | L | L | L | — |
| `hip-bump-sweep` | L | L | L | L | L | — |
| `triangle-choke` | L | R | R | L | L | ibjjf-gi: 4-12, 13-15; ibjjf-nogi: 4-12, 13-15 |
| `closed-guard-armbar` | L | L | L | L | L | — |
| `knee-cut-pass` | L | L | L | L | L | — |
| `leg-drag` | L | L | L | L | L | — |
| `side-control` | L | L | L | L | L | — |
| `north-south` | L | L | L | L | L | — |
| `super-chill-cross-side` | L | L | L | L | L | — |
| `paper-cutter-choke` | L | L | – | – | – | ibjjf-nogi: n/a; adcc-pro: n/a; adcc-open: n/a |
| `cross-side-crucifix` | L | L | L | R | R | adcc-pro: neck-crank finishes; adcc-open: neck-crank finishes |
| `cross-side-wrist-lock` | **I** | R | R | L | R | ijf: illegal; ibjjf-gi: 4-12, 13-15, 16-17, white; ibjjf-nogi: 4-12, 13-15, 16-17, white; adcc-open: kids-4-12, teens-13-14, teens-15-17 |
| `knee-on-belly` | L | L | L | L | L | — |
| `mount` | L | L | L | L | L | — |
| `cross-grip-mount-control` | L | L | L | L | L | — |
| `side-control-americana` | L | L | L | L | L | — |
| `side-control-kimura` | L | L | L | L | L | — |
| `side-control-straight-armbar` | L | L | L | L | L | — |
| `side-control-triangle` | L | R | R | L | L | ibjjf-gi: 4-12, 13-15; ibjjf-nogi: 4-12, 13-15 |
| `mounted-armbar` | L | L | L | L | L | — |
| `americana-from-mount` | L | L | L | L | L | — |
| `ezekiel-choke` | L | R | R | L | R | ibjjf-gi: 4-12, 13-15; ibjjf-nogi: 4-12, 13-15; adcc-open: kids-4-12 |
| `cross-collar-choke-from-mount` | L | L | – | – | – | ibjjf-nogi: n/a; adcc-pro: n/a; adcc-open: n/a |
| `kesa-leg-americana` | R | L | L | L | L | ijf: unclear |
| `kesa-leg-straight-armbar` | L | L | L | L | L | — |
| `kesa-head-and-arm-choke` | L | R | R | L | L | ibjjf-gi: 4-12, 13-15; ibjjf-nogi: 4-12, 13-15 |
| `kesa-kneebar` | **I** | R | R | L | R | ijf: illegal; ibjjf-gi: 4-12, 13-15, 16-17, white, blue, purple; ibjjf-nogi: 4-12, 13-15, 16-17, white, blue, purple; adcc-open: kids-4-12, teens-13-14, teens-15-17 |
| `north-south-triangle` | L | R | R | L | L | ibjjf-gi: 4-12, 13-15; ibjjf-nogi: 4-12, 13-15 |
| `north-south-choke` | L | L | L | L | L | — |
| `seoi-otoshi` | R | L | L | L | L | ijf: cadet (reverse seoi) |
| `okuri-eri-jime` | L | L | – | – | – | ibjjf-nogi: n/a; adcc-pro: n/a; adcc-open: n/a |
| `butterfly-sweep` | L | L | L | L | L | — |
| `kimura-from-turtle` | L | L | L | L | L | — |
| `upa-escape` | L | L | L | L | L | — |
| `elbow-escape` | L | L | L | L | L | — |
| `side-control-hip-escape` | L | L | L | L | L | — |
| `back-escape` | L | L | L | L | L | — |
| `uchi-mata-sukashi` | L | L | L | L | L | — |
| `osoto-gaeshi` | L | L | L | L | L | — |
| `tsubame-gaeshi` | L | L | L | L | L | — |
| `kouchi-gaeshi` | L | L | L | L | L | — |
| `ouchi-gaeshi` | L | L | L | L | L | — |
| `harai-goshi-gaeshi` | R | L | L | L | L | ijf: all (inside reap from behind) |
| `ushiro-goshi` | L | R | R | L | R | ibjjf-gi: any (if head/neck lands first); ibjjf-nogi: any (if head/neck lands first); adcc-open: kids/teens: back-arch suplex |
| `utsuri-goshi` | L | R | R | L | R | ibjjf-gi: any (if head/neck lands first); ibjjf-nogi: any (if head/neck lands first); adcc-open: kids/teens: back-arch suplex |
| `ashi-guruma` | L | L | L | L | L | — |
| `kosoto-gake` | L | L | L | L | L | — |
| `sumi-gaeshi` | L | L | L | L | R | adcc-open: guard-pull penalty |
| `yoko-shiho-gatame` | L | L | L | L | L | — |
| `guard-kimura` | L | L | L | L | L | — |
| `guillotine-choke` | R | R | R | L | R | ijf: unclear; ibjjf-gi: 4-12, 13-15; ibjjf-nogi: 4-12, 13-15; adcc-open: kids-4-12 (standing guillotine) |
| `omoplata` | R | R | R | L | L | ijf: unclear; ibjjf-gi: 4-12, 13-15; ibjjf-nogi: 4-12, 13-15 |
| `kob-far-side-armbar` | L | L | L | L | L | — |
| `baseball-bat-choke` | L | L | – | – | – | ibjjf-nogi: n/a; adcc-pro: n/a; adcc-open: n/a |

### 3.4 Proposed data shape and paste-ready values

Recommended: a new file, `data/legality.ts`. Each move keeps its current shape; the move page looks its legality up by id.

**Why (I, 75%):** rules change every year or two. One dated file is easier to update and review than 78 edits spread through `moves.ts`. The alternative is an optional `legality?: LegalityRule[]` field on `Move`, filled from the same map; it works too, but churns `moves.ts`.

The code below is generated from one profile table. I ran it under `node --experimental-strip-types` as a check: 78 ids, 5 entries each, 0 malformed. Every id matches `data/moves.ts` + `data/moves-research.ts` as of today.

```ts
// data/legality.ts — PROPOSED (not applied). Rules as of 2026-12-16; see research/legality-and-defense-2026-12.md.
// Paste the 3 types into lib/types.ts, the rest into data/legality.ts.

export type Ruleset = "ijf" | "ibjjf-gi" | "ibjjf-nogi" | "adcc-pro" | "adcc-open";
export type LegalityStatus = "legal" | "illegal" | "restricted" | "n/a";
export type LegalityRule = {
  ruleset: Ruleset;
  status: LegalityStatus;
  /** Divisions where it is illegal, when status is "restricted". */
  illegalFor?: string[];
  note: string;
  /** Rule citation, keyed to the research doc's source list. */
  ref: string;
};

export const legalityAsOf = "2026-12-16";
type Row = [Omit<LegalityRule, "ruleset">, Omit<LegalityRule, "ruleset">, Omit<LegalityRule, "ruleset">, Omit<LegalityRule, "ruleset">, Omit<LegalityRule, "ruleset">];
const RS: Ruleset[] = ["ijf", "ibjjf-gi", "ibjjf-nogi", "adcc-pro", "adcc-open"];
const L = (note: string, ref: string) => ({ status: "legal" as const, note, ref });
const I = (note: string, ref: string) => ({ status: "illegal" as const, note, ref });
const R = (illegalFor: string[], note: string, ref: string) => ({ status: "restricted" as const, illegalFor, note, ref });
const NA = (note: string, ref: string) => ({ status: "n/a" as const, note, ref });
const KIDS = ["4-12", "13-15"];
const KJW = ["4-12", "13-15", "16-17", "white"];
const TO_PURPLE = ["4-12", "13-15", "16-17", "white", "blue", "purple"];
const ADCC_YOUTH = ["kids-4-12", "teens-13-14", "teens-15-17"];
const rows = (r: Row): LegalityRule[] => r.map((e, i) => ({ ruleset: RS[i], ...e }));
const throwRow = (): Row => [L("Kodokan nage-waza; scores by landing (ippon/waza-ari/yuko).","J1 Art.15"),L("Takedown = 2 pts.","I1"),L("Legal; no-gi grips replace sleeve/lapel.","I1"),L("Takedown points; no gi required.","A1"),L("Legal all divisions.","A1/A2")];
const positionRow = (j?: string): Row => [L(j||"Legal.","J1"),L("Legal.","I1"),L("Legal.","I1"),L("Legal.","A1"),L("Legal.","A1/A2")];
const bentArmRow = (): Row => [L("Ude-garami is a Kodokan kansetsu-waza (classed as an elbow lock).","S1; J4"),L("Legal all divisions (not on the illegal list).","I1"),L("Legal all divisions.","I1"),L("Any shoulder lock legal.","A1"),L("Legal all divisions (Americana / Kimura listed legal for kids).","A1/A2")];
const P: Record<string, (arg?: string) => LegalityRule[]> = {
 throw: (): LegalityRule[] => rows(throwRow()),
 throwHeadDive: (): LegalityRule[] => { const p = throwRow(); p[0]=R(["cadet (head use)"],"Legal, but diving head-first into the mat = direct hansoku-make (all ages); cadets: using the head to throw = shido.","J1 Art.18.2.1, 18.1.4(33)"); return rows(p); },
 throwSeoi: (): LegalityRule[] => { const p = throwRow(); p[0]=R(["cadet (reverse seoi)"],"Legal. Reverse seoi-nage (same-lapel, turning away, uke can't break-fall) = shido + no score in cadet events; forbidden variation for all.","J1 Art.18.1.4(35)"); return rows(p); },
 throwSacrifice: (): LegalityRule[] => { const p = throwRow(); p[3]=L("Legal, but a failed sacrifice that grounds you can be read as a guard pull (−1 in points/OT/finals).","A1 scoring"); p[4]=R(["guard-pull penalty"],"Legal; same −1 guard-pull risk if it fails.","A1/A2"); return rows(p); },
 throwLift: (): LegalityRule[] => { const p = throwRow(); p[0]=L("Legal as a judo technique. Lifting a grounded opponent and driving them down WITHOUT a judo technique = hansoku-make.","J1 Art.18.2.2(9)"); p[1]=R(["any (if head/neck lands first)"],"Legal; a suplex-type throw landing on the head/neck is an illegal move (all divisions).","I1 row 26"); p[2]=p[1]; p[4]=R(["kids/teens: back-arch suplex"],"Hip lift is legal; back-arch suplexes are illegal for kids and teens. Ushiro/utsuri-goshi are not back-arch throws (inference, 70%).","A2"); return rows(p); },
 throwHGG: (): LegalityRule[] => { const p = throwRow(); p[0]=R(["all (inside reap from behind)"],"Legal ONLY when the supporting leg is reaped from outside/behind. Uke behind tori reaping tori's standing leg from the INSIDE = hansoku-make.","J1 Art.18.2.2(6)"); return rows(p); },
 position: (j?: string): LegalityRule[] => rows([L(j||"Legal.","J1"),L("Legal.","I1"),L("Legal.","I1"),L("Legal.","A1"),L("Legal.","A1/A2")]),
 sweep: (): LegalityRule[] => rows([L("Legal in ne-waza; a ground sweep is not a throw and does not score.","J1 Art.10, 15"),L("Sweep = 2 pts.","I1"),L("Sweep = 2 pts.","I1"),L("Sweep points.","A1"),L("Legal.","A1/A2")]),
 pass: (j?: string): LegalityRule[] => rows([L(j||"Legal in clear ne-waza.","J1 Art.18.1.2(20)"),L("Pass = 3 pts.","I1"),L("Pass = 3 pts.","I1"),L("Guard pass = 3 pts.","A2"),L("Legal.","A2")]),
 escape: (): LegalityRule[] => rows([L("Legal. Bridging onto the head to avoid a score is penalised (head defence).","J1 / IJF rules p.20"),L("Legal.","I1"),L("Legal.","I1"),L("Legal.","A1"),L("Legal.","A1/A2")]),
 straightArm: (): LegalityRule[] => rows([L("Elbow kansetsu-waza = the only joint lock allowed.","J1 D1.1; J4"),L("Legal all divisions (not on the illegal list).","I1"),L("Legal all divisions.","I1"),L("Any arm bar legal.","A1"),L("Legal all divisions.","A1/A2")]),
 bentArm: (): LegalityRule[] => rows([L("Ude-garami is a Kodokan kansetsu-waza (classed as an elbow lock).","S1; J4"),L("Legal all divisions (not on the illegal list).","I1"),L("Legal all divisions.","I1"),L("Any shoulder lock legal.","A1"),L("Legal all divisions (Americana / Kimura listed legal for kids).","A1/A2")]),
 nakedChoke: (n?: string): LegalityRule[] => rows([L(n||"Shime-waza; legal. Many national federations bar chokes under ~13 (IJF has no under-15 rules).","J1; J4"),L("Legal all divisions.","I1"),L("Legal all divisions.","I1"),L("Any choke legal (except hand on windpipe).","A1"),L("Legal all divisions.","A1/A2")]),
 giChoke: (n?: string): LegalityRule[] => rows([L(n||"Lapel shime-waza; legal. Not with belt / jacket-bottom / fingers only.","J1 Art.18.1.2(24)"),L("Legal all divisions.","I1"),NA("Needs a gi collar.","—"),NA("No-gi event (gi optional but rare); collar chokes only if a gi is worn.","A1 overview"),NA("As ADCC pro.","A1")]),
 armTriangle: (): LegalityRule[] => rows([L("Shime-waza with an arm inside; legal.","J1 Art.18.1.2(27)"),R(KIDS,"Arm triangle illegal 4–15.","I1 row 8; I2; I3"),R(KIDS,"Same as gi.","I1"),L("Legal.","A1"),L("Arm-in chokes legal all divisions.","A2")]),
 legTriangle: (): LegalityRule[] => rows([L("Sankaku-jime legal when an arm is inside; legs around the neck WITHOUT an arm = shido.","J1 Art.18.1.2(27)"),R(KIDS,"Triangle pulling the head illegal 4–15 (triangle without pulling head legal).","I1 row 7; I2; I3"),R(KIDS,"Same as gi.","I1"),L("Legal.","A1"),L("Legal all divisions; pulling head OK.","A2")]),
 frontGuillotine: (): LegalityRule[] => rows([R(["unclear"],"No explicit ban; front chokes are hadaka-jime variants. If the closed guard squeezes the trunk = do-jime (hansoku-make). Confidence 60%.","J1 Art.18.2.2(3); inference"),R(KIDS,"Frontal guillotine illegal 4–15.","I1 row 5; I2; I3"),R(KIDS,"Same as gi.","I1"),L("Legal (no crossface twisting the chin).","A1"),R(["kids-4-12 (standing guillotine)"],"Grounded guillotine legal all; standing guillotine illegal for kids 4–12.","A1/A2")]),
 ezekiel: (): LegalityRule[] => rows([L("Sode-guruma-jime is a Kodokan shime-waza; legal.","S3; J1"),R(KIDS,"Sleeve forearm choke (Ezekiel) illegal 4–15.","I1 row 4; I2; I3"),R(KIDS,"No-gi version (hand-to-wrist) — same column restriction assumed (70%).","I1"),L("Legal.","A1"),R(["kids-4-12"],"Punch chokes / Ezekiel illegal for kids 12 and under only.","A1/A2")]),
 omoplata: (): LegalityRule[] => rows([R(["unclear"],"A shoulder lock with the legs; IJF allows locks on the elbow only and the omoplata is not Kodokan-classified. Treat as not allowed unless the referee reads it as an elbow lock. Confidence 50%.","J1 D1.1; J4; inference"),R(KIDS,"Omoplata illegal 4–15.","I1 row 6; I2; I3"),R(KIDS,"Same as gi.","I1"),L("Legal.","A1"),L("Legal all divisions (listed legal for kids).","A1/A2")]),
 wristLock: (): LegalityRule[] => rows([I("Joint locks on any joint other than the elbow are not allowed.","J1 D1.1; J4"),R(KJW,"Wrist lock illegal 4–15, 16–17 (all belts) and adult/master white; legal blue+.","I1 row 10; I2; I3"),R(KJW,"Same as gi.","I1"),L("Any wrist lock legal.","A1"),R(ADCC_YOUTH,"Illegal for kids and teens (all levels); legal adults/masters.","A1/A2")]),
 kneebar: (): LegalityRule[] => rows([I("Not an elbow lock → illegal; treat as a dangerous act (likely direct hansoku-make, 60%).","J1 D1.1, Art.18.2.2(7); J4"),R(TO_PURPLE,"Kneebar legal brown/black only (gi, adult and masters).","I1 row 14; I2; I3; B-LL"),R(TO_PURPLE,"Kneebar legal brown/black only (no-gi).","I1 row 14"),L("Any leg lock legal.","A1"),R(ADCC_YOUTH,"Illegal for kids and teens; legal adults/masters.","A1/A2")]),
};

P.crucifix = (): LegalityRule[] => { const p=positionRow("Legal position; it is not an osaekomi unless uke's back is held to the mat (60%).");p[3]=R(["neck-crank finishes"],"Position legal; a crucifix neck crank (both shoulders trapped, downward neck pressure) is illegal.","A1");p[4]=R(["neck-crank finishes"],"Same; 'crank' finishes illegal for kids/teens; neck cranks illegal for all.","A1/A2");return rows(p); };
P.closedGuard = (): LegalityRule[] => { const p=positionRow("Legal; squeezing uke's trunk with crossed legs (do-jime) = hansoku-make.");p[0].ref="J1 Art.18.2.2(3)";p[1]=R(["16-17 & white: jumping closed guard","4-12/13-15/16-17/white: kidney squeeze"],"Position legal. Leg squeeze on kidneys/ribs illegal 4–12, 13–15, 16–17, white. Jumping closed guard: white belt = serious foul; from 1 Jan 2027 severe foul (DQ) for under-15 and white belts.","I1 rows 9 + jumping note; I4");p[2]=p[1];p[4]=R(["kids/teens beg-int: closed guard off a takedown","masters: jumping closed guard"],"Kids & teens (beg/int) cannot close guard during a takedown; jumping closed guard illegal for kids, teens and masters.","A1/A2");return rows(p); };
P.backControl = (): LegalityRule[] => { const p=positionRow("Legal; not an osaekomi (uke face-down). Body triangle with a squeeze = do-jime (hansoku-make).");p[0].ref="J1 Art.18.2.2(3)";p[4]=R(ADCC_YOUTH,"Body-triangle rib/kidney compression illegal for kids/teens.","A2 'Compressions'");return rows(p); };
P.kesaLegAmericana = (): LegalityRule[] => { const p=bentArmRow();p[0]=R(["unclear"],"Ude-garami with the leg: legal while the pressure is on the elbow; a referee may read it as a shoulder crank. Not ashi-garami (that is a separate banned lock). Confidence 60%.","J1 Art.9(7), D1.1; S1; inference");return rows(p); };

export const legalityById: Record<string, LegalityRule[]> = {
  "tomoe-nage": P.throwSacrifice(),
  "uchi-mata": P.throwHeadDive(),
  "harai-goshi": P.throwHeadDive(),
  "tai-otoshi": P.throwHeadDive(),
  "tsurikomi-goshi": P.throw(),
  "okuriashi-harai": P.throw(),
  "koshi-guruma": P.throw(),
  "deashi-harai": P.throw(),
  "kosoto-gari": P.throw(),
  "kouchi-gari": P.throw(),
  "hiza-guruma": P.throw(),
  "sasae-tsurikomi-ashi": P.throw(),
  "uki-goshi": P.throw(),
  "osoto-gari": P.throw(),
  "o-goshi": P.throw(),
  "ouchi-gari": P.throw(),
  "seoi-nage": P.throwSeoi(),
  "kesa-gatame": P.position("Osaekomi-waza: yuko 5 s, waza-ari 10 s, ippon 20 s."),
  "kata-gatame": P.position("Osaekomi-waza (5/10/20 s)."),
  "juji-gatame": P.straightArm(),
  "half-guard-bottom": P.position("Legal; legs entangling uke stop osaekomi (toketa)."),
  "back-control": P.backControl(),
  "rear-naked-choke": P.nakedChoke("Hadaka-jime; legal. Body-triangle squeeze at the same time = do-jime (hansoku-make)."),
  "closed-guard": P.closedGuard(),
  "scissor-sweep": P.sweep(),
  "hip-bump-sweep": P.sweep(),
  "triangle-choke": P.legTriangle(),
  "closed-guard-armbar": P.straightArm(),
  "knee-cut-pass": P.pass(),
  "leg-drag": P.pass("Leg grip allowed only in clear ne-waza; if uke stands it is tachi-waza → leg grab = shido."),
  "side-control": P.position("Yoko-shiho / kuzure-kami-shiho family; osaekomi."),
  "north-south": P.position("Kami-shiho-gatame family; osaekomi (5/10/20 s)."),
  "super-chill-cross-side": P.position("Side-control variant; osaekomi if uke is controlled on the back."),
  "paper-cutter-choke": P.giChoke(),
  "cross-side-crucifix": P.crucifix(),
  "cross-side-wrist-lock": P.wristLock(),
  "knee-on-belly": P.position("Legal, but not an osaekomi (knee contact only); no score. Confidence 70%."),
  "mount": P.position("Tate-shiho-gatame; osaekomi."),
  "cross-grip-mount-control": P.position("Tate-shiho variant; osaekomi."),
  "side-control-americana": P.bentArm(),
  "side-control-kimura": P.bentArm(),
  "side-control-straight-armbar": P.straightArm(),
  "side-control-triangle": P.legTriangle(),
  "mounted-armbar": P.straightArm(),
  "americana-from-mount": P.bentArm(),
  "ezekiel-choke": P.ezekiel(),
  "cross-collar-choke-from-mount": P.giChoke(),
  "kesa-leg-americana": P.kesaLegAmericana(),
  "kesa-leg-straight-armbar": P.straightArm(),
  "kesa-head-and-arm-choke": P.armTriangle(),
  "kesa-kneebar": P.kneebar(),
  "north-south-triangle": P.legTriangle(),
  "north-south-choke": P.nakedChoke("Legal shime-waza (arm-only neck choke). Confidence 70%."),
  "seoi-otoshi": P.throwSeoi(),
  "okuri-eri-jime": P.giChoke("Kodokan shime-waza; legal. Cadets: if uke loses consciousness they cannot continue."),
  "butterfly-sweep": P.sweep(),
  "kimura-from-turtle": P.bentArm(),
  "upa-escape": P.escape(),
  "elbow-escape": P.escape(),
  "side-control-hip-escape": P.escape(),
  "back-escape": P.escape(),
  "uchi-mata-sukashi": P.throw(),
  "osoto-gaeshi": P.throw(),
  "tsubame-gaeshi": P.throw(),
  "kouchi-gaeshi": P.throw(),
  "ouchi-gaeshi": P.throw(),
  "harai-goshi-gaeshi": P.throwHGG(),
  "ushiro-goshi": P.throwLift(),
  "utsuri-goshi": P.throwLift(),
  "ashi-guruma": P.throw(),
  "kosoto-gake": P.throw(),
  "sumi-gaeshi": P.throwSacrifice(),
  "yoko-shiho-gatame": P.position("Osaekomi-waza (5/10/20 s)."),
  "guard-kimura": P.bentArm(),
  "guillotine-choke": P.frontGuillotine(),
  "omoplata": P.omoplata(),
  "kob-far-side-armbar": P.straightArm(),
  "baseball-bat-choke": P.giChoke(),
};
```

**UI suggestion (I, 70%):**
- On the move page, show a row of five small badges (IJF · IBJJF gi · IBJJF no-gi · ADCC · ADCC open), coloured legal / restricted / illegal / n/a.
- Tapping a badge opens its note and `illegalFor`.
- In the library, add a filter by "my rule set + division", for example `ibjjf-gi` + `white`, that greys out moves illegal for that division.

---

## 4. Defender-side branches

### 4.1 How to represent sides (proposal)

**Recommended (I, 75%): one optional field on the two types that already carry reactions.**

```ts
// lib/types.ts — PROPOSED
export type Side = "attacker" | "defender";

export type DecisionBranch = {
  side?: Side;            // NEW — missing = "attacker" (all current data stays valid)
  cue?: DecisionCue;
  trigger: string;
  action: string;
  moveId?: string;
  leadsTo?: string;
};

export type PositionFlowEdge = {
  side?: Side;            // NEW — missing = "attacker"
  fromNodeId: string;
  toNodeId: string;
  trigger: string;
  label: string;
  kind: FlowEdgeKind;
  moveId?: string;
};

export type PositionFlowCluster = {
  // ...existing fields...
  /** NEW, optional: whose point of view the root node takes, e.g. "Bottom player under mount". */
  protagonist?: string;
};
```

**What `side` means:**
- `side` is relative to the **protagonist**: the player doing the decision view's move, or the player in the cluster's root node.
- `"defender"` means the branch's `action` is done by the *other* player, in answer to the protagonist.
- So the top player's re-mount after an elbow escape is `side: "defender"` in the escape cluster.
- The same re-mount would be an attacker edge if a mount cluster ever showed it.

**Why relative, not absolute** (I, 70%):
- An absolute label such as top/bottom or tori/uke breaks in standing judo, where nobody is on top.
- It also breaks in the kaeshi cluster, where the counterer is the protagonist.
- A relative label keeps each view readable as "what I do" against "what they do to me".

**UI** (I, 65%):
- In each decision view and cluster graph, add a toggle: **"Your options" / "Their answers"**.
- Alternatively, show defender branches in a second column with a different edge colour, so `kind` keeps its current colour.

**Alternative considered: a second `defenseView?: DecisionView` on `Move`.**
- For: it keeps the two perspectives in fully separate panels.
- Against:
  - every move has two views to keep in sync;
  - flow edges still need some way to mark sides;
  - it does nothing for clusters.
- Not recommended.

**Existing edges that are already defender-side** (re-tag them `side: "defender"`):

| Cluster | Edge | Why |
|---|---|---|
| `bjj-half-guard-chain` | `bjj-half-guard-bottom → bjj-half-guard-top` (`knee-cut-pass`) | The root is the bottom player; the passer acts. |
| `bjj-half-guard-chain` | `bjj-half-guard-top → bjj-top-pass-finish` (`knee-cut-pass`) | Same. |
| `bjj-back-control-chain` | `bjj-back-control-top → bjj-back-control-bottom-defense` (`back-escape`) | The root is the top player; the label is the bottom player's escape. |
| `bjj-escape-chain` | none | All six edges are the bottom player's actions, so they stay attacker. |
| `judo-kaeshi-waza-chain` | `judo-counter-leg → judo-uke-attacks` (recovery, no moveId) | "Uke recovers": the original thrower acts, and the counterer is the protagonist. |

The 4 existing decision views for escapes (`upa-escape`, `elbow-escape`, `side-control-hip-escape`, `back-escape`) keep their current branches as `attacker`, because the escaping player is the protagonist. Their new branches below are the top player's counters.

### 4.2 New moves needed (stubs)

These are the minimum fields; steps and images come later. They are the defensive moves that the branches below point to.

| id | name | practice | section / category | Why needed | Source | Conf. |
|---|---|---|---|---|---|---|
| `closed-guard-break` | Closed-Guard Break (posture and open) | Jiu-Jitsu | Passing / Pass | The top player's first answer to every closed-guard attack | D5; D6 | 85% |
| `armbar-hitchhiker-escape` | Hitchhiker Armbar Escape | Jiu-Jitsu | Escapes / Escape | Defense to `closed-guard-armbar`, `mounted-armbar`, `juji-gatame` | D1; D2 | 80% |
| `armbar-stack-defense` | Armbar Stack Defense | Jiu-Jitsu (+Judo) | Escapes / Escape | Defense when the armbar comes from guard | D2 | 75% |
| `triangle-defense` | Triangle Defense (posture, elbow in, stack-pass) | Jiu-Jitsu | Escapes / Escape | Defense to `triangle-choke` and `side-control-triangle` | B10; B11 | 80% |
| `omoplata-defense` | Omoplata Forward-Roll Defense | Jiu-Jitsu | Escapes / Escape | Defense to `omoplata` | D11 | 75% |
| `kimura-defense` | Kimura Defense (grip own belt / leg) | Jiu-Jitsu | Escapes / Escape | Defense to 3 kimura moves | D3; D4 | 75% |
| `guillotine-defense` | Guillotine Defense (hand-fight and posture) | Jiu-Jitsu | Escapes / Escape | Defense to `guillotine-choke` | D5 (posture neutralises it) | 60% |
| `knee-on-belly-escape` | Knee-on-Belly Escape | Jiu-Jitsu | Escapes / Escape | The `knee-on-belly` decision view and cluster have no defense | D7; D8 | 80% |
| `north-south-escape` | North-South Escape | Jiu-Jitsu (+Judo) | Escapes / Escape | `north-south` and `north-south-choke` have no defense | D12 | 60% |
| `kesa-gatame-escape` | Kesa-Gatame Escape (bridge-roll / sit-up) | Judo (+Jiu-Jitsu) | Katame-waza or Escapes / Escape | Judo ne-waza has no escape moves at all | S18; S19; S20 | 80% |
| `turtle` | Turtle (defensive position) | Judo + Jiu-Jitsu | Escapes / Position | The common answer to pins. `kimura-from-turtle` already assumes it. | J1 (osaekomi needs uke on the back) | 80% |

**Optional judo additions** (decision §6 Q4):
- `uchi-mata-gaeshi`: the counter to uchi-mata, from S3 (F, 80%).
- `ura-nage`: the counter to seoi-nage and hip throws, from S3 (F, 80%).
- `koshi-block`: a hip-block or jigotai concept. It has no Kodokan name; D15 lists "Block to…" drills (F, 55%).

**MoveSection note:** judo has no "Escapes" section yet. Either use `"Escapes"` with `practice: "Judo"`, or add `"Bogyo"`/`"Defense"` to `MoveSection`. This is decision Q4 in §6.

### 4.3 Defender edges per cluster (paste-ready `PositionFlowEdge` + new nodes)

Each block gives:
- **new nodes**: append them to the cluster's `nodes`;
- **edges**: append them to its `edges`.

Every edge ends with a `// tag source conf` comment.

#### 4.3.1 `judo-foot-sweep-chain` (protagonist: tori sweeping)
```ts
// node
{ id: "judo-fs-uke-counters", label: "Uke counters the sweep", practice: "Judo", summary: "Uke lifts the targeted foot over the sweep and sweeps back.", moveIds: ["tsubame-gaeshi"] },
// edges
{ side: "defender", fromNodeId: "judo-light-foot", toNodeId: "judo-fs-uke-counters", kind: "attack", trigger: "Uke feels the sweep early and lifts the foot over it.", label: "Tsubame-gaeshi", moveId: "tsubame-gaeshi" }, // F S14 85%
{ side: "defender", fromNodeId: "judo-lateral-travel", toNodeId: "judo-fs-uke-counters", kind: "attack", trigger: "Uke reads the okuriashi timing and lifts the swept foot.", label: "Tsubame-gaeshi vs okuriashi", moveId: "tsubame-gaeshi" }, // F S14 75%
{ side: "defender", fromNodeId: "judo-knee-line", toNodeId: "judo-standard-movement", kind: "recovery", trigger: "Uke bends the blocked knee and steps around the wheel.", label: "Step around the knee block" }, // I 60%
{ side: "defender", fromNodeId: "judo-ankle-line", toNodeId: "judo-standard-movement", kind: "recovery", trigger: "Uke steps over the blocking foot before the turn lands.", label: "Step over the ankle block" }, // I 60%
```

#### 4.3.2 `judo-forward-pressure-chain` (protagonist: tori)
```ts
{ id: "judo-fp-uke-counters", label: "Uke counters the entry", practice: "Judo", summary: "Uke stays behind tori's hips or voids the attacking leg.", moveIds: ["ouchi-gaeshi", "ushiro-goshi", "uchi-mata-sukashi"] },
{ side: "defender", fromNodeId: "judo-inside-reap-lane", toNodeId: "judo-fp-uke-counters", kind: "attack", trigger: "Tori's ouchi reaches but tori's weight stays behind the reap.", label: "Ouchi-gaeshi", moveId: "ouchi-gaeshi" }, // F S17 80%
{ side: "defender", fromNodeId: "judo-hip-entry-lane", toNodeId: "judo-fp-uke-counters", kind: "attack", trigger: "Tori turns in but uke's hips end up below and behind tori's.", label: "Ushiro-goshi", moveId: "ushiro-goshi" }, // F S3; S4 (non-Kodokan ura-no-kata) 75%
{ side: "defender", fromNodeId: "judo-hip-entry-lane", toNodeId: "judo-forward-pressure", kind: "recovery", trigger: "Uke drops the hips and pushes the near hip before tori loads.", label: "Hip block (jigotai)" }, // F D15 (heading only) 55%
{ side: "defender", fromNodeId: "judo-turn-throw-lane", toNodeId: "judo-fp-uke-counters", kind: "attack", trigger: "Tori swings uchi-mata between uke's legs.", label: "Uchi-mata-sukashi", moveId: "uchi-mata-sukashi" }, // F S12 85%
{ side: "defender", fromNodeId: "judo-turn-throw-lane", toNodeId: "judo-forward-pressure", kind: "recovery", trigger: "Tori's tai-otoshi leg is visible before the pull.", label: "Step over the tai-otoshi leg" }, // I 60%
```

#### 4.3.3 `judo-small-reap-renraku-chain` (protagonist: tori)
```ts
{ id: "judo-sr-uke-counters", label: "Uke counters the reap", practice: "Judo", summary: "Uke lifts or rides the reaping leg and turns it back on tori.", moveIds: ["kouchi-gaeshi", "ouchi-gaeshi", "uchi-mata-sukashi"] },
{ side: "defender", fromNodeId: "judo-small-reap-threat", toNodeId: "judo-sr-uke-counters", kind: "attack", trigger: "Kouchi is a probe with no kuzushi; uke lifts the reaped foot and turns.", label: "Kouchi-gaeshi", moveId: "kouchi-gaeshi" }, // F S16 80%
{ side: "defender", fromNodeId: "judo-uke-retreats", toNodeId: "judo-sr-uke-counters", kind: "attack", trigger: "Tori follows with ouchi while uke is still balanced.", label: "Ouchi-gaeshi", moveId: "ouchi-gaeshi" }, // F S17 75%
{ side: "defender", fromNodeId: "judo-uke-forward-loaded", toNodeId: "judo-sr-uke-counters", kind: "attack", trigger: "Uke senses the uchi-mata after the back-reaps.", label: "Uchi-mata-sukashi", moveId: "uchi-mata-sukashi" }, // F S12 80%
```

#### 4.3.4 `judo-kaeshi-waza-chain` (protagonist: the counterer)
```ts
{ id: "judo-kaeshi-newaza", label: "Counter fails into ne-waza", practice: "Judo", summary: "Both land with no score; the first to settle a pin wins the exchange.", moveIds: ["kesa-gatame", "yoko-shiho-gatame"] },
{ side: "defender", fromNodeId: "judo-counter-leg", toNodeId: "judo-kaeshi-newaza", kind: "transition", trigger: "The kaeshi lands both players with no score.", label: "Follow straight into osaekomi", moveId: "kesa-gatame" }, // I (J1 Art.10 transition rule supports it) 65%
{ side: "defender", fromNodeId: "judo-counter-hip", toNodeId: "judo-kaeshi-newaza", kind: "transition", trigger: "Ushiro-/utsuri-goshi lifts but drops short.", label: "Turn in on landing and pin", moveId: "yoko-shiho-gatame" }, // I 55%
{ side: "defender", fromNodeId: "judo-counter-void", toNodeId: "judo-uke-attacks", kind: "recovery", trigger: "The thrower feels the void and keeps the hikite tight.", label: "Re-base, don't re-swing" }, // F (fallback text already in uchi-mata DV) 65%
```

#### 4.3.5 `judo-newaza-control-chain` (protagonist: tori pinning)
```ts
{ id: "judo-pin-broken", label: "Osaekomi broken", practice: "Judo", summary: "Uke turns to the belly, entangles a leg, or reverses; the hold-down clock stops (toketa).", moveIds: ["kesa-gatame-escape", "half-guard-bottom", "turtle", "armbar-hitchhiker-escape"] }, // ids NEW: kesa-gatame-escape, turtle, armbar-hitchhiker-escape
{ side: "defender", fromNodeId: "judo-side-pin", toNodeId: "judo-pin-broken", kind: "recovery", trigger: "Tori's weight drifts toward uke's head in kesa.", label: "Bridge and roll over the trapped-arm side", moveId: "kesa-gatame-escape" }, // F S18; S19; S20 80%
{ side: "defender", fromNodeId: "judo-side-pin", toNodeId: "judo-pin-broken", kind: "recovery", trigger: "Uke gets the legs around one of tori's legs.", label: "Leg entangle = toketa", moveId: "half-guard-bottom" }, // F J1 Art.19 osaekomi definition; S24 85%
{ side: "defender", fromNodeId: "judo-side-pin", toNodeId: "judo-pin-broken", kind: "recovery", trigger: "The head control slips and uke can turn face-down.", label: "Turn to the belly (turtle)", moveId: "turtle" }, // F J1 (uke must be on the back for osaekomi) 80%
{ side: "defender", fromNodeId: "judo-arm-isolation", toNodeId: "judo-pin-broken", kind: "recovery", trigger: "Juji-gatame is set but the elbow line is not yet straight.", label: "Thumb up, turn toward tori's legs", moveId: "armbar-hitchhiker-escape" }, // F D1 75%
```

#### 4.3.6 `judo-tachi-to-newaza-chain` (protagonist: tori after the throw)
```ts
{ side: "defender", fromNodeId: "judo-throw-landing", toNodeId: "judo-throw-landing", kind: "recovery", trigger: "Uke lands on the side and posts a hand at once.", label: "Stand up (back to tachi-waza; leg-grab rules apply again)" }, // F J1 Art.10(B); J6 65%
{ side: "defender", fromNodeId: "judo-transition-arm", toNodeId: "judo-throw-landing", kind: "recovery", trigger: "The sleeve grip is kept but uke clasps hands before the roll.", label: "Clasp hands and turn to the knees", moveId: "turtle" }, // I 60% (NEW id: turtle)
```

#### 4.3.7 `bjj-closed-guard-chain` (protagonist: bottom)
```ts
{ id: "bjj-guard-opened", label: "Guard opened by top", practice: "Jiu-Jitsu", summary: "The top player postured and opened the ankles; now passing.", moveIds: ["closed-guard-break", "knee-cut-pass", "leg-drag"] }, // closed-guard-break NEW
{ side: "defender", fromNodeId: "bjj-closed-guard-bottom", toNodeId: "bjj-guard-opened", kind: "transition", trigger: "Top gets upright posture with hands on hips or biceps before you break it.", label: "Stand (or kneel) and open the guard", moveId: "closed-guard-break" }, // F D5; D6 85%
{ side: "defender", fromNodeId: "bjj-situp-lane", toNodeId: "bjj-closed-guard-bottom", kind: "recovery", trigger: "You sit up for the hip bump.", label: "Sprawl the hips back, don't post the hand" }, // F B1; B2 (posting gives the kimura) 70%
{ side: "defender", fromNodeId: "bjj-arm-split", toNodeId: "bjj-guard-opened", kind: "recovery", trigger: "One arm is in, one is out, and the leg climbs.", label: "Posture, elbow in, stack and pass", moveId: "triangle-defense" }, // F B10; B11 80% (NEW id)
{ side: "defender", fromNodeId: "bjj-arm-split", toNodeId: "bjj-guard-opened", kind: "recovery", trigger: "The armbar is set before the elbow is straight.", label: "Stack and keep the elbow bent", moveId: "armbar-stack-defense" }, // F D2 75% (NEW id)
{ side: "defender", fromNodeId: "bjj-posted-arm", toNodeId: "bjj-closed-guard-bottom", kind: "recovery", trigger: "The figure-four grip lands on the posted arm.", label: "Grip own belt, elbow tight", moveId: "kimura-defense" }, // F D3; D4 75% (NEW id)
{ side: "defender", fromNodeId: "bjj-posted-arm", toNodeId: "bjj-guard-opened", kind: "recovery", trigger: "The arm wraps the neck as you drive forward.", label: "Two-on-one the choking wrist, posture up", moveId: "guillotine-defense" }, // F D5 (posture neutralises guillotine) 60% (NEW id)
{ side: "defender", fromNodeId: "bjj-stacked-triangle", toNodeId: "bjj-guard-opened", kind: "recovery", trigger: "The leg swings over the trapped shoulder.", label: "Forward roll out of the omoplata", moveId: "omoplata-defense" }, // F D11 75% (NEW id)
```

#### 4.3.8 `bjj-half-guard-chain` (protagonist: bottom; two existing edges re-tagged, see §4.1)
```ts
{ side: "defender", fromNodeId: "bjj-half-guard-bottom", toNodeId: "bjj-half-guard-top", kind: "transition", trigger: "The bottom player's knee shield is up but the shoulders are flat.", label: "Crossface and underhook to flatten" }, // F B7; B8 (counters assume this pressure) 65%
{ side: "defender", fromNodeId: "bjj-guard-rebuild", toNodeId: "bjj-half-guard-top", kind: "transition", trigger: "The bottom player reaches for closed guard but the hips stay square.", label: "Re-pin the knee line before the legs lock" }, // I 55%
```

#### 4.3.9 `bjj-top-control-chain` (protagonist: top)
```ts
{ id: "bjj-top-lost", label: "Bottom recovers", practice: "Jiu-Jitsu", summary: "Guard, half guard or turtle recovered from under the pin.", moveIds: ["side-control-hip-escape", "elbow-escape", "upa-escape", "knee-on-belly-escape", "turtle"] }, // 2 NEW ids
{ side: "defender", fromNodeId: "bjj-side-control-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "Frames hold and a knee fits into the space.", label: "Hip escape to guard", moveId: "side-control-hip-escape" }, // F B14; D14 85%
{ side: "defender", fromNodeId: "bjj-side-control-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "The near hip is unblocked and the bottom player can turn away.", label: "Turn to the knees (turtle)", moveId: "turtle" }, // F D13 65%
{ side: "defender", fromNodeId: "bjj-knee-on-belly-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "The knee floats and the bottom player blocks knee and hip.", label: "Push, shrimp, recover the knee", moveId: "knee-on-belly-escape" }, // F D7; D8 75%
{ side: "defender", fromNodeId: "bjj-mount-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "Top leans or posts high and one arm and foot can be trapped.", label: "Upa (trap and roll)", moveId: "upa-escape" }, // F B16 85%
{ side: "defender", fromNodeId: "bjj-mount-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "Top sits heavy and still; the bottom player frames the hip.", label: "Elbow-knee escape", moveId: "elbow-escape" }, // F B13 85%
{ side: "defender", fromNodeId: "bjj-mount-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "The mounted armbar swings before the elbow is straight.", label: "Hitchhiker escape", moveId: "armbar-hitchhiker-escape" }, // F D1 70%
```

#### 4.3.10 `bjj-escape-chain` (protagonist: bottom; these are the top player's counters)
```ts
{ id: "bjj-esc-top-holds", label: "Top keeps the pin", practice: "Jiu-Jitsu", summary: "The top player answered the escape and is pinning again.", moveIds: ["mount", "kesa-gatame", "north-south", "knee-on-belly"] },
{ side: "defender", fromNodeId: "bjj-mount-bottom", toNodeId: "bjj-esc-top-holds", kind: "transition", trigger: "The bottom player traps an arm and bridges.", label: "Post the free hand wide, keep the hips low", moveId: "mount" }, // F B16 70%
{ side: "defender", fromNodeId: "bjj-mount-bottom", toNodeId: "bjj-esc-top-holds", kind: "transition", trigger: "The elbow frame pushes your knee to start the elbow escape.", label: "Switch hips toward kesa before the knee slides through", moveId: "kesa-gatame" }, // F D16 (forum) 50%
{ side: "defender", fromNodeId: "bjj-side-control-bottom", toNodeId: "bjj-esc-top-holds", kind: "transition", trigger: "The bottom player shrimps to insert a knee.", label: "Block the hip, switch to north-south", moveId: "north-south" }, // F D13 65%
{ side: "defender", fromNodeId: "bjj-side-control-bottom", toNodeId: "bjj-esc-top-holds", kind: "transition", trigger: "The frame lands on your neck and the hips move out.", label: "Step up to knee-on-belly", moveId: "knee-on-belly" }, // F D13 60%
{ side: "defender", fromNodeId: "bjj-back-bottom", toNodeId: "bjj-esc-top-holds", kind: "transition", trigger: "The escape slides to the mat side and turns in.", label: "Follow over the top to mount", moveId: "mount" }, // F B17; B18 65%
```

#### 4.3.11 `bjj-back-control-chain` (protagonist: top)
```ts
{ id: "bjj-back-escaped", label: "Back escaped", practice: "Jiu-Jitsu", summary: "Hooks cleared, hips on the mat, turned in.", moveIds: ["back-escape", "closed-guard"] },
{ side: "defender", fromNodeId: "bjj-choke-lane", toNodeId: "bjj-back-control-bottom-defense", kind: "recovery", trigger: "The choking arm slides across the throat.", label: "Two-on-one the choking hand, chin down", moveId: "back-escape" }, // F B15; B17 85%
{ side: "defender", fromNodeId: "bjj-back-control-bottom-defense", toNodeId: "bjj-back-escaped", kind: "recovery", trigger: "The hand fight holds and the bottom hook is loose.", label: "Clear the hook, shoulders to the mat, turn in", moveId: "back-escape" }, // F B17; B18 80%
```

#### 4.3.12 `bjj-escape-to-offense-loop` (protagonist: bottom; these are top's counters)
```ts
{ id: "bjj-loop-top-flattens", label: "Top flattens the escape", practice: "Jiu-Jitsu", summary: "The top player stops the loop before the sweep.", moveIds: ["knee-cut-pass", "mount"] },
{ side: "defender", fromNodeId: "bjj-loop-half-guard", toNodeId: "bjj-loop-top-flattens", kind: "transition", trigger: "Half guard is recovered but there is no underhook yet.", label: "Crossface, flatten, knee cut", moveId: "knee-cut-pass" }, // F B7; B8 (their counters assume this pass) 65%
{ side: "defender", fromNodeId: "bjj-loop-butterfly", toNodeId: "bjj-loop-top-flattens", kind: "recovery", trigger: "The butterfly hook starts to lift.", label: "Post the leg and hand wide on the sweep side" }, // F B24 (describes this defense, then how to beat it) 65%
{ side: "defender", fromNodeId: "bjj-loop-mount-bottom", toNodeId: "bjj-loop-top-flattens", kind: "recovery", trigger: "The arm and foot on one side are trapped.", label: "Free the trapped side's hand to post", moveId: "mount" }, // F B16 70%
```

#### 4.3.13 `bjj-knee-on-belly-attack-chain` (protagonist: top)
```ts
{ id: "bjj-kob-escaped", label: "Knee-on-belly escaped", practice: "Jiu-Jitsu", summary: "Knee pushed off, hips out, guard or half guard recovered.", moveIds: ["knee-on-belly-escape", "half-guard-bottom"] }, // NEW id
{ side: "defender", fromNodeId: "bjj-kob-pressure", toNodeId: "bjj-kob-escaped", kind: "recovery", trigger: "The knee lifts slightly and a hand can block the knee and the other the hip/ankle.", label: "Block, shrimp, knee in", moveId: "knee-on-belly-escape" }, // F D7; D8 80%
{ side: "defender", fromNodeId: "bjj-kob-pressure", toNodeId: "bjj-kob-escaped", kind: "recovery", trigger: "Gi grips are available and the top player's base is narrow.", label: "Grip and turn in to deep half", moveId: "half-guard-bottom" }, // F D8 (excerpt: gi grips into deep half) 60%
{ side: "defender", fromNodeId: "bjj-kob-arm-push", toNodeId: "bjj-kob-pressure", kind: "recovery", trigger: "You feel the armbar coming off your push.", label: "Stop straight-arm pushing; elbows in, push with the forearm frame" }, // F B19; B20 (the push is what the armbar uses) 70%
{ side: "defender", fromNodeId: "bjj-kob-collar", toNodeId: "bjj-kob-escaped", kind: "recovery", trigger: "Both collar grips are in for the baseball-bat choke.", label: "Turn toward the knee before the rotation finishes" }, // I 55%
```

### 4.4 Defender branches per decision view (paste-ready, append to `decisionView.branches`)

Each line ends with a `// tag source conf` comment.

#### Judo standing

**`uchi-mata`**
```ts
{ side: "defender", cue: "step", trigger: "You feel tori's leg come between yours before the lift.", action: "Step the inside leg out of the path and turn with the swing.", moveId: "uchi-mata-sukashi", leadsTo: "Tori falls forward through the void." }, // F S12 85%
{ side: "defender", cue: "block", trigger: "Tori turns in but has not lifted.", action: "Drop the hips and push the near hip away (jigotai).", leadsTo: "Uchi-mata stalls; watch for the ouchi switch." }, // F D15 heading 55%
```
**`okuriashi-harai`**
```ts
{ side: "defender", cue: "lateral", trigger: "Tori's sweeping foot comes in early on your lateral step.", action: "Lift the foot and sweep tori's sweeping leg back.", moveId: "tsubame-gaeshi", leadsTo: "Counter foot-sweep." }, // F S14 75%
{ side: "defender", cue: "step", trigger: "You notice the side-step rhythm is being timed.", action: "Square up and stop stepping both feet together.", leadsTo: "Sweep lane closes; tori must change direction." }, // I 55%
```
**`deashi-harai`**
```ts
{ side: "defender", cue: "ankle", trigger: "The sweep comes as your lead foot is still light.", action: "Lift the foot over the sweep and sweep back.", moveId: "tsubame-gaeshi", leadsTo: "Counter foot-sweep." }, // F S14 85%
{ side: "defender", cue: "block", trigger: "The sweep lands but you are still upright.", action: "Put weight on the swept foot and keep the posture tall.", leadsTo: "Sweep absorbed; tori may switch to hiza-guruma." }, // I 55%
```
**`kouchi-gari`**
```ts
{ side: "defender", cue: "step", trigger: "Kouchi reaps with no real kuzushi.", action: "Lift the reaped foot and turn tori with the hands.", moveId: "kouchi-gaeshi", leadsTo: "Counter throw." }, // F S16 80%
{ side: "defender", cue: "block", trigger: "The reap catches the heel.", action: "Step the reaped foot back out of the hook rather than resisting.", leadsTo: "You escape, but tori's seoi lane may open (see tori's branch)." }, // F S9 (describes this reaction as the seoi trigger) 70%
```
**`hiza-guruma`**
```ts
{ side: "defender", cue: "step", trigger: "Tori's foot reaches for your knee.", action: "Bend the knee and step through, past the block.", leadsTo: "Wheel misses." }, // I 60%
{ side: "defender", cue: "block", trigger: "Tori commits to the knee block off-balance.", action: "Counter with hiza-guruma on tori's blocking leg (non-Kodokan pairing).", moveId: "hiza-guruma", leadsTo: "Counter throw." }, // F S5 (non-Kodokan go-no-sen list; existence disputed) 45%
```
**`sasae-tsurikomi-ashi`**
```ts
{ side: "defender", cue: "step", trigger: "The ankle block arrives before the turn.", action: "Step over the blocking foot.", leadsTo: "Block misses; tori is turned with no throw." }, // I 60%
```
**`osoto-gari`**
```ts
{ side: "defender", cue: "block", trigger: "Tori reaps while still upright, with you not broken backward.", action: "Keep the hips forward and reap tori's reaping leg back.", moveId: "osoto-gaeshi", leadsTo: "Counter throw." }, // F S13 85%
{ side: "defender", cue: "step", trigger: "The reaping leg swings in late.", action: "Step the target leg back and keep the chest square.", leadsTo: "Reap misses; tori is now on one leg." }, // I 60%
```

#### Judo ne-waza

**`kesa-gatame`** (protagonist on top; defender is under the pin)
```ts
{ side: "defender", cue: "posture-up", trigger: "Tori's weight drifts toward your head.", action: "Bridge into tori and roll them over your trapped-arm shoulder.", moveId: "kesa-gatame-escape", leadsTo: "Reversal to top." }, // F S18; S19; S20 80%
{ side: "defender", cue: "transition", trigger: "Tori's legs are close to your hips.", action: "Scoot the hips under and wrap a leg (half guard).", moveId: "half-guard-bottom", leadsTo: "Osaekomi broken (toketa)." }, // F J1; S24 85%
{ side: "defender", cue: "arm-split", trigger: "The trapped arm can slide toward your own hip.", action: "Pull the elbow out and back to free the arm.", leadsTo: "Two arms free; frames and turn possible." }, // F S19 65%
{ side: "defender", cue: "lateral", trigger: "Head control slips.", action: "Turn to the belly.", moveId: "turtle", leadsTo: "Osaekomi ends; guard the kimura." }, // F J1 80% (NEW id)
{ side: "defender", cue: "posture-up", trigger: "Tori circles toward your head too early.", action: "Sit up behind tori.", leadsTo: "You take the top / back." }, // F S18 65%
```

#### BJJ closed guard (protagonist: bottom; the defender is the top player)

**`closed-guard`**
```ts
{ side: "defender", cue: "posture-up", trigger: "You are in the guard and your posture is still upright.", action: "Hands on hips or biceps, then stand or kneel and open the ankles.", moveId: "closed-guard-break", leadsTo: "Open guard; start passing." }, // F D5; D6 85%
{ side: "defender", cue: "arm-split", trigger: "One of your hands drifts inside the hips.", action: "Keep both arms in or both out; never one in, one out.", leadsTo: "Triangle and armbar lanes stay closed." }, // F B10 80%
```
**`scissor-sweep`**
```ts
{ side: "defender", cue: "wide-base", trigger: "The shin slides across your belly.", action: "Step the far leg wide and sit the hips back.", leadsTo: "Sweep stalls; expect the triangle off it." }, // F B21; B22 (sweep→triangle when based) 65%
```
**`hip-bump-sweep`**
```ts
{ side: "defender", cue: "posture-up", trigger: "The bottom player sits up for the bump.", action: "Sprawl the hips back instead of posting the hand.", leadsTo: "Base kept; no kimura or guillotine lane." }, // F B1; B2 70%
{ side: "defender", cue: "block", trigger: "You already posted and the figure-four is coming.", action: "Grab your own belt and pin the elbow to your side.", moveId: "kimura-defense", leadsTo: "Kimura stalled." }, // F D3; D4 75% (NEW id)
```
**`triangle-choke`**
```ts
{ side: "defender", cue: "posture-up", trigger: "The leg climbs over your shoulder.", action: "Posture up, pull the trapped elbow inside, then stack and pass.", moveId: "triangle-defense", leadsTo: "Triangle defended; passing." }, // F B10; B11 80% (NEW id)
{ side: "defender", cue: "transition", trigger: "The triangle is locked and you are stacked.", action: "Keep the posture; expect the omoplata switch and be ready to roll.", moveId: "omoplata-defense", leadsTo: "Forward roll out." }, // F D11 70% (NEW id)
```
**`closed-guard-armbar`**
```ts
{ side: "defender", cue: "posture-up", trigger: "The hips climb and the leg comes over your head.", action: "Stack your weight onto their shoulders and keep the elbow bent.", moveId: "armbar-stack-defense", leadsTo: "Armbar fails; pass from the stack." }, // F D2 75% (NEW id)
{ side: "defender", cue: "lateral", trigger: "The arm is nearly straight.", action: "Thumb up, rotate toward their legs (hitchhiker).", moveId: "armbar-hitchhiker-escape", leadsTo: "Arm free; you land in the stack." }, // F D1; D2 75% (NEW id)
```

#### BJJ passing (protagonist: top; the defender is the bottom player)

**`knee-cut-pass`**
```ts
{ side: "defender", cue: "arm-split", trigger: "The knee cuts across but the passer's head is high.", action: "Get the underhook on the cutting side and come up.", moveId: "back-control", leadsTo: "Back take or reversal." }, // F B7; B8 75%
{ side: "defender", cue: "block", trigger: "The knee starts to slide.", action: "Frame on the hip and keep the knee shield.", moveId: "half-guard-bottom", leadsTo: "Half guard kept." }, // F B8 70%
```
**`leg-drag`**
```ts
{ side: "defender", cue: "block", trigger: "The legs are dragged across but the passer is upright and distant.", action: "Frame the hip, step the outside foot to the hip, re-guard.", leadsTo: "Guard recovered." }, // F D9; D10 70%
{ side: "defender", cue: "lateral", trigger: "The far hip is not controlled.", action: "Turn away to deep half or turtle.", moveId: "turtle", leadsTo: "Pass avoided; new fight." }, // F D10 (excerpt) 60% (NEW id)
```

#### BJJ pins (protagonist: top; the defender is the bottom player)

**`side-control`**
```ts
{ side: "defender", cue: "block", trigger: "Frames are set on the neck and hip.", action: "Shrimp out and insert the knee.", moveId: "side-control-hip-escape", leadsTo: "Guard or half guard." }, // F B14; D14 85%
{ side: "defender", cue: "lateral", trigger: "The near hip is free.", action: "Turn to the knees.", moveId: "turtle", leadsTo: "Turtle; guard the kimura." }, // F D13 65% (NEW id)
```
**`north-south`**
```ts
{ side: "defender", cue: "block", trigger: "The chest settles over your head.", action: "Frame on the hips and walk the legs to the open side.", moveId: "north-south-escape", leadsTo: "Angle changes; turn in." }, // F D12 60% (NEW id)
{ side: "defender", cue: "arm-split", trigger: "The arm slides under your head for the choke.", action: "Frame the choking side ('answer the phone'); don't stay flat.", leadsTo: "North-south choke stalled." }, // F D12 60%
```
**`super-chill-cross-side`**
```ts
{ side: "defender", cue: "arm-split", trigger: "The near elbow is about to be pinned.", action: "Free the near elbow to your hip before they settle.", moveId: "side-control-hip-escape", leadsTo: "Frames available again." }, // I 55%
{ side: "defender", cue: "block", trigger: "You want to push their head with the far arm.", action: "Don't reach across; it feeds the crucifix.", leadsTo: "Crucifix lane stays closed." }, // F app's own crucifix trigger + K1 60%
```
**`paper-cutter-choke`**
```ts
{ side: "defender", cue: "block", trigger: "The collar grip goes in deep.", action: "Chin down, two-on-one the gripping wrist, turn toward them.", leadsTo: "Choke stalled." }, // I 55%
```
**`cross-side-crucifix`**
```ts
{ side: "defender", cue: "arm-split", trigger: "Your near arm is being trapped by their legs.", action: "Keep the elbow bent and turn into them before the legs lock.", leadsTo: "Crucifix avoided." }, // I 55%
```
**`cross-side-wrist-lock`**
```ts
{ side: "defender", cue: "block", trigger: "The hand is isolated.", action: "Make a fist, keep the wrist straight, pull the elbow to the ribs.", leadsTo: "Wrist lock stalled." }, // I 55%
```
**`knee-on-belly`**
```ts
{ side: "defender", cue: "block", trigger: "The knee lands on the belly.", action: "Block the knee and hip, then shrimp away and recover the knee.", moveId: "knee-on-belly-escape", leadsTo: "Guard or half guard." }, // F D7; D8 80% (NEW id)
{ side: "defender", cue: "arm-split", trigger: "You want to push the knee with a straight arm.", action: "Push with a bent forearm frame, elbows in.", leadsTo: "Far-side armbar lane closed." }, // F B19; B20 70%
{ side: "defender", cue: "transition", trigger: "The top player's base is narrow and gi grips are free.", action: "Grip and turn in under them to deep half.", moveId: "half-guard-bottom", leadsTo: "Deep half; sweep threat." }, // F D8 60%
```
**`mount`**
```ts
{ side: "defender", cue: "posture-up", trigger: "Top leans forward or posts high.", action: "Trap the arm and foot on one side and bridge.", moveId: "upa-escape", leadsTo: "Reversal to closed guard top." }, // F B16 85%
{ side: "defender", cue: "block", trigger: "Top sits heavy and still.", action: "Frame the hip and elbow-knee escape.", moveId: "elbow-escape", leadsTo: "Half guard or guard." }, // F B13 85%
{ side: "defender", cue: "arm-split", trigger: "Top is hunting an arm.", action: "Keep elbows tight, hands at the collar; don't push the chest.", leadsTo: "No arm isolated." }, // F B25 (survival-first) 70%
```
**`cross-grip-mount-control`**
```ts
{ side: "defender", cue: "arm-split", trigger: "Your wrist is gripped across the body.", action: "Rotate the thumb out, pull the elbow to the ribs, bridge toward the grip side.", leadsTo: "Grip broken." }, // I 55%
```

#### BJJ submissions from top (the defender is the bottom player)

**`side-control-americana`**
```ts
{ side: "defender", cue: "block", trigger: "The wrist is pinned and the elbow bent.", action: "Pull the elbow to the ribs and turn into the attacker; don't straighten the arm.", leadsTo: "Lock stalled without feeding the straight armbar." }, // I 60%
```
**`side-control-kimura`**
```ts
{ side: "defender", cue: "block", trigger: "The figure-four closes.", action: "Grip your own belt or pants, elbow tight.", moveId: "kimura-defense", leadsTo: "Kimura stalled; watch the switch to the straight armbar." }, // F D3; D4 75% (NEW id)
```
**`side-control-triangle`**
```ts
{ side: "defender", cue: "arm-split", trigger: "The far arm is being pinned to your chest.", action: "Keep the far arm free and turn to the knees before the legs lock.", moveId: "triangle-defense", leadsTo: "Triangle avoided." }, // I 55% (NEW id)
```
**`americana-from-mount`**
```ts
{ side: "defender", cue: "block", trigger: "The near wrist is pinned.", action: "Elbow to the ribs, bridge toward the trapped arm.", leadsTo: "Lock broken; mount loosened." }, // I 60%
```
**`kimura-from-turtle`**
```ts
{ side: "defender", cue: "block", trigger: "The grip catches the near arm.", action: "Grip your own belt; if rolled, roll with the kimura's direction.", moveId: "kimura-defense", leadsTo: "Lock stalled or rolled out." }, // F D3 65% (NEW id)
```

#### BJJ escapes (protagonist: bottom; the defender is the TOP player)

**`upa-escape`**
```ts
{ side: "defender", cue: "wide-base", trigger: "The bottom player traps your arm and bridges.", action: "Post the free hand and the trapped side's foot wide; hips low.", moveId: "mount", leadsTo: "Mount kept." }, // F B16 75%
{ side: "defender", cue: "transition", trigger: "The bridge lifts you high but your base holds.", action: "Ride up to a high or technical mount.", moveId: "mount", leadsTo: "Back take available." }, // I 55%
```
**`elbow-escape`**
```ts
{ side: "defender", cue: "block", trigger: "The elbow frame pushes your knee.", action: "Switch the hips toward kesa before the knee slides through.", moveId: "kesa-gatame", leadsTo: "Pin kept." }, // F D16 (forum) 50%
{ side: "defender", cue: "transition", trigger: "Half guard is recovered.", action: "Crossface and knee cut before the second knee comes in.", moveId: "knee-cut-pass", leadsTo: "Back to side control." }, // F B7; B8 65%
```
**`side-control-hip-escape`**
```ts
{ side: "defender", cue: "block", trigger: "The bottom player shrimps.", action: "Block the near hip with knee or forearm.", leadsTo: "Knee can't insert." }, // F D13 65%
{ side: "defender", cue: "transition", trigger: "The frame and hip movement keep coming.", action: "Switch to north-south or kesa.", moveId: "north-south", leadsTo: "New pin angle." }, // F D13 60%
{ side: "defender", cue: "transition", trigger: "Space opens above the hips.", action: "Pop up to knee-on-belly.", moveId: "knee-on-belly", leadsTo: "Mobile pin." }, // F D13 60%
```
**`back-escape`**
```ts
{ side: "defender", cue: "transition", trigger: "The escape slides to the mat side and turns in.", action: "Follow the turn to mount.", moveId: "mount", leadsTo: "Mount." }, // F B17; B18 65%
{ side: "defender", cue: "block", trigger: "The bottom hook is being cleared.", action: "Re-insert the hook or switch to a body triangle (BJJ only; in judo it is do-jime = hansoku-make).", moveId: "back-control", leadsTo: "Back kept." }, // I 55% + J1 18.2.2(3) 90%
```

---

## 5. "Super-chill" (open question Q7)

- **Most likely source (F, 55%): Henry Akins.**
  - Akins is a Rickson Gracie black belt who teaches as "Hidden Jiu-Jitsu" [K2].
  - His course *Cross Side Domination* is listed as teaching a "Super Chill Position". The listing describes relaxed, energy-saving control that collapses frames, with armlocks, the paper cutter, kimuras and wrist locks off it [K1].
- **Why this raises my confidence (I, 65%):** the app already groups `paper-cutter-choke`, `cross-side-crucifix` and `cross-side-wrist-lock` around `super-chill-cross-side`. That is the same set of follow-ups as the listing. Whoever named it for Geoffrey probably watched Akins's material or a clip from it.
- **Not confirmed:** I didn't watch the video, and I found no page on Akins's own site with the exact title. K1 is a third-party listing.
- **Standard name (F, 85%):** none. It is a variant of side control, the cross-side or yoko-shiho family, not a named position in IBJJF or Kodokan terms.
- **Suggestion:**
  - keep the display name "Super Chill (cross-side variant)";
  - set `japaneseName` to "Cross Side Control";
  - add a resource line crediting Akins with "attribution 55%" until Geoffrey's friend confirms.

---

## 6. Open questions for Geoffrey

1. **Judo-illegal moves inside judo clusters.**
   - `kesa-kneebar` (illegal in judo; probably hansoku-make) carries `alsoPracticedIn: Judo` and is an edge in `judo-newaza-control-chain`.
   - Options: keep them with a red "IJF illegal" badge; move the kneebar edge into a BJJ kesa cluster; or remove `Judo` from `alsoPracticedIn`.
2. **Where should legality live?** In `data/legality.ts` (recommended), or as a `legality` field on `Move`?
3. **Which rule sets and divisions?**
   - Five rule sets are included. Do you compete or teach under UAEJJF/AJP, NAGA or USA Judo youth rules? Each can be added as another `ruleset`.
   - Should the app store "my division" (for example IBJJF masters blue) to grey out illegal moves?
4. **Judo defensive moves.**
   - Should judo blocks (hip block, stepping over) become moves, or stay as `action` text with no `moveId`?
   - Should `uchi-mata-gaeshi` and `ura-nage` be added?
   - Should `MoveSection` gain a judo "Defense" section?
5. **Representing sides:** the `side` field (recommended) or a `defenseView`? And the UI toggle "Your options / Their answers", or a two-column view?
6. **Omoplata in judo** (50%) and **kesa leg Americana in judo** (60%) are rule-reading calls. Does a judo referee or coach you know rule them legal?
7. **Unconfirmed leg-grab penalties:** the 2010 first-offence penalty and the 2022–2024 penalty. Should I chase the old IJF rulebook PDFs (the 2010 and 2018 editions), or is the current rule enough?
8. **Low-confidence defender edges and branches (≤55%):** 18 of them, mostly the finer submission defenses. Should they go in with a "draft" flag, or wait until checked with your instructor?

---

## 7. What was not done

- **No data or app files were changed.**
- **The IJF SOR 21.01.2026 PDF (J2) was not read**, because it is over 10 MB. J1, a 2025–2028-cycle copy, was used instead. If J2 differs on any article cited here, J2 wins.
- **The IBJJF grid ticks were read from two secondary transcriptions (I2, I3), not from the official image.** The row names come from the official PDF (I1). For rule text, the official rulebook prevails.
- **The ADCC column-to-division placement is my inference, at 85%.** It was made by matching the grid's X counts to A1's division lists, and every row checked was consistent.
- **Low-confidence defense branches are marked with their confidence**, and none are hidden.
