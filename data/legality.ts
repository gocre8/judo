// Competition legality per move and rule set. Rules as of 2026-12-16.
// Generated from research/legality-and-defense-2026-12.md §3.4 (research agent).
// Confidence and sources are in that document; refs below use its source keys.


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
