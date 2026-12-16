import type { DecisionBranch, MoveResource, PositionFlowEdge, PositionFlowNode } from "@/lib/types";

// Generated 2026-12-16 from research/legality-and-defense-2026-12.md (§4.3, §4.4)
// and research/video-links-2026-12.md. `confidence` and `source` come from each line's
// research comment (F = found in a source, I = inference). Regenerate rather than hand-edit.

/** Defender-side branches appended to each move's decision view. */
export const defenderBranches: Record<string, DecisionBranch[]> = {
  "uchi-mata": [
    { side: "defender", cue: "step", trigger: "You feel tori's leg come between yours before the lift.", action: "Step the inside leg out of the path and turn with the swing.", moveId: "uchi-mata-sukashi", leadsTo: "Tori falls forward through the void.", confidence: 85, source: "F S12 85%" },
    { side: "defender", cue: "block", trigger: "Tori turns in but has not lifted.", action: "Drop the hips and push the near hip away (jigotai).", leadsTo: "Uchi-mata stalls; watch for the ouchi switch.", confidence: 55, source: "F D15 heading 55%" },
  ],
  "okuriashi-harai": [
    { side: "defender", cue: "lateral", trigger: "Tori's sweeping foot comes in early on your lateral step.", action: "Lift the foot and sweep tori's sweeping leg back.", moveId: "tsubame-gaeshi", leadsTo: "Counter foot-sweep.", confidence: 75, source: "F S14 75%" },
    { side: "defender", cue: "step", trigger: "You notice the side-step rhythm is being timed.", action: "Square up and stop stepping both feet together.", leadsTo: "Sweep lane closes; tori must change direction.", confidence: 55, source: "I 55%" },
  ],
  "deashi-harai": [
    { side: "defender", cue: "ankle", trigger: "The sweep comes as your lead foot is still light.", action: "Lift the foot over the sweep and sweep back.", moveId: "tsubame-gaeshi", leadsTo: "Counter foot-sweep.", confidence: 85, source: "F S14 85%" },
    { side: "defender", cue: "block", trigger: "The sweep lands but you are still upright.", action: "Put weight on the swept foot and keep the posture tall.", leadsTo: "Sweep absorbed; tori may switch to hiza-guruma.", confidence: 55, source: "I 55%" },
  ],
  "kouchi-gari": [
    { side: "defender", cue: "step", trigger: "Kouchi reaps with no real kuzushi.", action: "Lift the reaped foot and turn tori with the hands.", moveId: "kouchi-gaeshi", leadsTo: "Counter throw.", confidence: 80, source: "F S16 80%" },
    { side: "defender", cue: "block", trigger: "The reap catches the heel.", action: "Step the reaped foot back out of the hook rather than resisting.", leadsTo: "You escape, but tori's seoi lane may open (see tori's branch).", confidence: 70, source: "F S9 (describes this reaction as the seoi trigger) 70%" },
  ],
  "hiza-guruma": [
    { side: "defender", cue: "step", trigger: "Tori's foot reaches for your knee.", action: "Bend the knee and step through, past the block.", leadsTo: "Wheel misses.", confidence: 60, source: "I 60%" },
    { side: "defender", cue: "block", trigger: "Tori commits to the knee block off-balance.", action: "Counter with hiza-guruma on tori's blocking leg (non-Kodokan pairing).", moveId: "hiza-guruma", leadsTo: "Counter throw.", confidence: 45, source: "F S5 (non-Kodokan go-no-sen list; existence disputed) 45%" },
  ],
  "sasae-tsurikomi-ashi": [
    { side: "defender", cue: "step", trigger: "The ankle block arrives before the turn.", action: "Step over the blocking foot.", leadsTo: "Block misses; tori is turned with no throw.", confidence: 60, source: "I 60%" },
  ],
  "osoto-gari": [
    { side: "defender", cue: "block", trigger: "Tori reaps while still upright, with you not broken backward.", action: "Keep the hips forward and reap tori's reaping leg back.", moveId: "osoto-gaeshi", leadsTo: "Counter throw.", confidence: 85, source: "F S13 85%" },
    { side: "defender", cue: "step", trigger: "The reaping leg swings in late.", action: "Step the target leg back and keep the chest square.", leadsTo: "Reap misses; tori is now on one leg.", confidence: 60, source: "I 60%" },
  ],
  "kesa-gatame": [
    { side: "defender", cue: "posture-up", trigger: "Tori's weight drifts toward your head.", action: "Bridge into tori and roll them over your trapped-arm shoulder.", moveId: "kesa-gatame-escape", leadsTo: "Reversal to top.", confidence: 80, source: "F S18; S19; S20 80%" },
    { side: "defender", cue: "transition", trigger: "Tori's legs are close to your hips.", action: "Scoot the hips under and wrap a leg (half guard).", moveId: "half-guard-bottom", leadsTo: "Osaekomi broken (toketa).", confidence: 85, source: "F J1; S24 85%" },
    { side: "defender", cue: "arm-split", trigger: "The trapped arm can slide toward your own hip.", action: "Pull the elbow out and back to free the arm.", leadsTo: "Two arms free; frames and turn possible.", confidence: 65, source: "F S19 65%" },
    { side: "defender", cue: "lateral", trigger: "Head control slips.", action: "Turn to the belly.", moveId: "turtle", leadsTo: "Osaekomi ends; guard the kimura.", confidence: 80, source: "F J1 80% (NEW id)" },
    { side: "defender", cue: "posture-up", trigger: "Tori circles toward your head too early.", action: "Sit up behind tori.", leadsTo: "You take the top / back.", confidence: 65, source: "F S18 65%" },
  ],
  "closed-guard": [
    { side: "defender", cue: "posture-up", trigger: "You are in the guard and your posture is still upright.", action: "Hands on hips or biceps, then stand or kneel and open the ankles.", moveId: "closed-guard-break", leadsTo: "Open guard; start passing.", confidence: 85, source: "F D5; D6 85%" },
    { side: "defender", cue: "arm-split", trigger: "One of your hands drifts inside the hips.", action: "Keep both arms in or both out; never one in, one out.", leadsTo: "Triangle and armbar lanes stay closed.", confidence: 80, source: "F B10 80%" },
  ],
  "scissor-sweep": [
    { side: "defender", cue: "wide-base", trigger: "The shin slides across your belly.", action: "Step the far leg wide and sit the hips back.", leadsTo: "Sweep stalls; expect the triangle off it.", confidence: 65, source: "F B21; B22 (sweep\u2192triangle when based) 65%" },
  ],
  "hip-bump-sweep": [
    { side: "defender", cue: "posture-up", trigger: "The bottom player sits up for the bump.", action: "Sprawl the hips back instead of posting the hand.", leadsTo: "Base kept; no kimura or guillotine lane.", confidence: 70, source: "F B1; B2 70%" },
    { side: "defender", cue: "block", trigger: "You already posted and the figure-four is coming.", action: "Grab your own belt and pin the elbow to your side.", moveId: "kimura-defense", leadsTo: "Kimura stalled.", confidence: 75, source: "F D3; D4 75% (NEW id)" },
  ],
  "triangle-choke": [
    { side: "defender", cue: "posture-up", trigger: "The leg climbs over your shoulder.", action: "Posture up, pull the trapped elbow inside, then stack and pass.", moveId: "triangle-defense", leadsTo: "Triangle defended; passing.", confidence: 80, source: "F B10; B11 80% (NEW id)" },
    { side: "defender", cue: "transition", trigger: "The triangle is locked and you are stacked.", action: "Keep the posture; expect the omoplata switch and be ready to roll.", moveId: "omoplata-defense", leadsTo: "Forward roll out.", confidence: 70, source: "F D11 70% (NEW id)" },
  ],
  "closed-guard-armbar": [
    { side: "defender", cue: "posture-up", trigger: "The hips climb and the leg comes over your head.", action: "Stack your weight onto their shoulders and keep the elbow bent.", moveId: "armbar-stack-defense", leadsTo: "Armbar fails; pass from the stack.", confidence: 75, source: "F D2 75% (NEW id)" },
    { side: "defender", cue: "lateral", trigger: "The arm is nearly straight.", action: "Thumb up, rotate toward their legs (hitchhiker).", moveId: "armbar-hitchhiker-escape", leadsTo: "Arm free; you land in the stack.", confidence: 75, source: "F D1; D2 75% (NEW id)" },
  ],
  "knee-cut-pass": [
    { side: "defender", cue: "arm-split", trigger: "The knee cuts across but the passer's head is high.", action: "Get the underhook on the cutting side and come up.", moveId: "back-control", leadsTo: "Back take or reversal.", confidence: 75, source: "F B7; B8 75%" },
    { side: "defender", cue: "block", trigger: "The knee starts to slide.", action: "Frame on the hip and keep the knee shield.", moveId: "half-guard-bottom", leadsTo: "Half guard kept.", confidence: 70, source: "F B8 70%" },
  ],
  "leg-drag": [
    { side: "defender", cue: "block", trigger: "The legs are dragged across but the passer is upright and distant.", action: "Frame the hip, step the outside foot to the hip, re-guard.", leadsTo: "Guard recovered.", confidence: 70, source: "F D9; D10 70%" },
    { side: "defender", cue: "lateral", trigger: "The far hip is not controlled.", action: "Turn away to deep half or turtle.", moveId: "turtle", leadsTo: "Pass avoided; new fight.", confidence: 60, source: "F D10 (excerpt) 60% (NEW id)" },
  ],
  "side-control": [
    { side: "defender", cue: "block", trigger: "Frames are set on the neck and hip.", action: "Shrimp out and insert the knee.", moveId: "side-control-hip-escape", leadsTo: "Guard or half guard.", confidence: 85, source: "F B14; D14 85%" },
    { side: "defender", cue: "lateral", trigger: "The near hip is free.", action: "Turn to the knees.", moveId: "turtle", leadsTo: "Turtle; guard the kimura.", confidence: 65, source: "F D13 65% (NEW id)" },
  ],
  "north-south": [
    { side: "defender", cue: "block", trigger: "The chest settles over your head.", action: "Frame on the hips and walk the legs to the open side.", moveId: "north-south-escape", leadsTo: "Angle changes; turn in.", confidence: 60, source: "F D12 60% (NEW id)" },
    { side: "defender", cue: "arm-split", trigger: "The arm slides under your head for the choke.", action: "Frame the choking side ('answer the phone'); don't stay flat.", leadsTo: "North-south choke stalled.", confidence: 60, source: "F D12 60%" },
  ],
  "super-chill-cross-side": [
    { side: "defender", cue: "arm-split", trigger: "The near elbow is about to be pinned.", action: "Free the near elbow to your hip before they settle.", moveId: "side-control-hip-escape", leadsTo: "Frames available again.", confidence: 55, source: "I 55%" },
    { side: "defender", cue: "block", trigger: "You want to push their head with the far arm.", action: "Don't reach across; it feeds the crucifix.", leadsTo: "Crucifix lane stays closed.", confidence: 60, source: "F app's own crucifix trigger + K1 60%" },
  ],
  "paper-cutter-choke": [
    { side: "defender", cue: "block", trigger: "The collar grip goes in deep.", action: "Chin down, two-on-one the gripping wrist, turn toward them.", leadsTo: "Choke stalled.", confidence: 55, source: "I 55%" },
  ],
  "cross-side-crucifix": [
    { side: "defender", cue: "arm-split", trigger: "Your near arm is being trapped by their legs.", action: "Keep the elbow bent and turn into them before the legs lock.", leadsTo: "Crucifix avoided.", confidence: 55, source: "I 55%" },
  ],
  "cross-side-wrist-lock": [
    { side: "defender", cue: "block", trigger: "The hand is isolated.", action: "Make a fist, keep the wrist straight, pull the elbow to the ribs.", leadsTo: "Wrist lock stalled.", confidence: 55, source: "I 55%" },
  ],
  "knee-on-belly": [
    { side: "defender", cue: "block", trigger: "The knee lands on the belly.", action: "Block the knee and hip, then shrimp away and recover the knee.", moveId: "knee-on-belly-escape", leadsTo: "Guard or half guard.", confidence: 80, source: "F D7; D8 80% (NEW id)" },
    { side: "defender", cue: "arm-split", trigger: "You want to push the knee with a straight arm.", action: "Push with a bent forearm frame, elbows in.", leadsTo: "Far-side armbar lane closed.", confidence: 70, source: "F B19; B20 70%" },
    { side: "defender", cue: "transition", trigger: "The top player's base is narrow and gi grips are free.", action: "Grip and turn in under them to deep half.", moveId: "half-guard-bottom", leadsTo: "Deep half; sweep threat.", confidence: 60, source: "F D8 60%" },
  ],
  "mount": [
    { side: "defender", cue: "posture-up", trigger: "Top leans forward or posts high.", action: "Trap the arm and foot on one side and bridge.", moveId: "upa-escape", leadsTo: "Reversal to closed guard top.", confidence: 85, source: "F B16 85%" },
    { side: "defender", cue: "block", trigger: "Top sits heavy and still.", action: "Frame the hip and elbow-knee escape.", moveId: "elbow-escape", leadsTo: "Half guard or guard.", confidence: 85, source: "F B13 85%" },
    { side: "defender", cue: "arm-split", trigger: "Top is hunting an arm.", action: "Keep elbows tight, hands at the collar; don't push the chest.", leadsTo: "No arm isolated.", confidence: 70, source: "F B25 (survival-first) 70%" },
  ],
  "cross-grip-mount-control": [
    { side: "defender", cue: "arm-split", trigger: "Your wrist is gripped across the body.", action: "Rotate the thumb out, pull the elbow to the ribs, bridge toward the grip side.", leadsTo: "Grip broken.", confidence: 55, source: "I 55%" },
  ],
  "side-control-americana": [
    { side: "defender", cue: "block", trigger: "The wrist is pinned and the elbow bent.", action: "Pull the elbow to the ribs and turn into the attacker; don't straighten the arm.", leadsTo: "Lock stalled without feeding the straight armbar.", confidence: 60, source: "I 60%" },
  ],
  "side-control-kimura": [
    { side: "defender", cue: "block", trigger: "The figure-four closes.", action: "Grip your own belt or pants, elbow tight.", moveId: "kimura-defense", leadsTo: "Kimura stalled; watch the switch to the straight armbar.", confidence: 75, source: "F D3; D4 75% (NEW id)" },
  ],
  "side-control-triangle": [
    { side: "defender", cue: "arm-split", trigger: "The far arm is being pinned to your chest.", action: "Keep the far arm free and turn to the knees before the legs lock.", moveId: "triangle-defense", leadsTo: "Triangle avoided.", confidence: 55, source: "I 55% (NEW id)" },
  ],
  "americana-from-mount": [
    { side: "defender", cue: "block", trigger: "The near wrist is pinned.", action: "Elbow to the ribs, bridge toward the trapped arm.", leadsTo: "Lock broken; mount loosened.", confidence: 60, source: "I 60%" },
  ],
  "kimura-from-turtle": [
    { side: "defender", cue: "block", trigger: "The grip catches the near arm.", action: "Grip your own belt; if rolled, roll with the kimura's direction.", moveId: "kimura-defense", leadsTo: "Lock stalled or rolled out.", confidence: 65, source: "F D3 65% (NEW id)" },
  ],
  "upa-escape": [
    { side: "defender", cue: "wide-base", trigger: "The bottom player traps your arm and bridges.", action: "Post the free hand and the trapped side's foot wide; hips low.", moveId: "mount", leadsTo: "Mount kept.", confidence: 75, source: "F B16 75%" },
    { side: "defender", cue: "transition", trigger: "The bridge lifts you high but your base holds.", action: "Ride up to a high or technical mount.", moveId: "mount", leadsTo: "Back take available.", confidence: 55, source: "I 55%" },
  ],
  "elbow-escape": [
    { side: "defender", cue: "block", trigger: "The elbow frame pushes your knee.", action: "Switch the hips toward kesa before the knee slides through.", moveId: "kesa-gatame", leadsTo: "Pin kept.", confidence: 50, source: "F D16 (forum) 50%" },
    { side: "defender", cue: "transition", trigger: "Half guard is recovered.", action: "Crossface and knee cut before the second knee comes in.", moveId: "knee-cut-pass", leadsTo: "Back to side control.", confidence: 65, source: "F B7; B8 65%" },
  ],
  "side-control-hip-escape": [
    { side: "defender", cue: "block", trigger: "The bottom player shrimps.", action: "Block the near hip with knee or forearm.", leadsTo: "Knee can't insert.", confidence: 65, source: "F D13 65%" },
    { side: "defender", cue: "transition", trigger: "The frame and hip movement keep coming.", action: "Switch to north-south or kesa.", moveId: "north-south", leadsTo: "New pin angle.", confidence: 60, source: "F D13 60%" },
    { side: "defender", cue: "transition", trigger: "Space opens above the hips.", action: "Pop up to knee-on-belly.", moveId: "knee-on-belly", leadsTo: "Mobile pin.", confidence: 60, source: "F D13 60%" },
  ],
  "back-escape": [
    { side: "defender", cue: "transition", trigger: "The escape slides to the mat side and turns in.", action: "Follow the turn to mount.", moveId: "mount", leadsTo: "Mount.", confidence: 65, source: "F B17; B18 65%" },
    { side: "defender", cue: "block", trigger: "The bottom hook is being cleared.", action: "Re-insert the hook or switch to a body triangle (BJJ only; in judo it is do-jime = hansoku-make).", moveId: "back-control", leadsTo: "Back kept.", confidence: 55, source: "I 55% + J1 18.2.2(3) 90%" },
  ],
};

/** New nodes and defender edges appended to each flow cluster. */
export const defenderFlowAdditions: Record<string, { nodes: PositionFlowNode[]; edges: PositionFlowEdge[] }> = {
  "judo-foot-sweep-chain": {
    nodes: [
      { id: "judo-fs-uke-counters", label: "Uke counters the sweep", practice: "Judo", summary: "Uke lifts the targeted foot over the sweep and sweeps back.", moveIds: ["tsubame-gaeshi"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "judo-light-foot", toNodeId: "judo-fs-uke-counters", kind: "attack", trigger: "Uke feels the sweep early and lifts the foot over it.", label: "Tsubame-gaeshi", moveId: "tsubame-gaeshi", confidence: 85, source: "F S14 85%" },
      { side: "defender", fromNodeId: "judo-lateral-travel", toNodeId: "judo-fs-uke-counters", kind: "attack", trigger: "Uke reads the okuriashi timing and lifts the swept foot.", label: "Tsubame-gaeshi vs okuriashi", moveId: "tsubame-gaeshi", confidence: 75, source: "F S14 75%" },
      { side: "defender", fromNodeId: "judo-knee-line", toNodeId: "judo-standard-movement", kind: "recovery", trigger: "Uke bends the blocked knee and steps around the wheel.", label: "Step around the knee block", confidence: 60, source: "I 60%" },
      { side: "defender", fromNodeId: "judo-ankle-line", toNodeId: "judo-standard-movement", kind: "recovery", trigger: "Uke steps over the blocking foot before the turn lands.", label: "Step over the ankle block", confidence: 60, source: "I 60%" },
    ],
  },
  "judo-forward-pressure-chain": {
    nodes: [
      { id: "judo-fp-uke-counters", label: "Uke counters the entry", practice: "Judo", summary: "Uke stays behind tori's hips or voids the attacking leg.", moveIds: ["ouchi-gaeshi", "ushiro-goshi", "uchi-mata-sukashi"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "judo-inside-reap-lane", toNodeId: "judo-fp-uke-counters", kind: "attack", trigger: "Tori's ouchi reaches but tori's weight stays behind the reap.", label: "Ouchi-gaeshi", moveId: "ouchi-gaeshi", confidence: 80, source: "F S17 80%" },
      { side: "defender", fromNodeId: "judo-hip-entry-lane", toNodeId: "judo-fp-uke-counters", kind: "attack", trigger: "Tori turns in but uke's hips end up below and behind tori's.", label: "Ushiro-goshi", moveId: "ushiro-goshi", confidence: 75, source: "F S3; S4 (non-Kodokan ura-no-kata) 75%" },
      { side: "defender", fromNodeId: "judo-hip-entry-lane", toNodeId: "judo-forward-pressure", kind: "recovery", trigger: "Uke drops the hips and pushes the near hip before tori loads.", label: "Hip block (jigotai)", confidence: 55, source: "F D15 (heading only) 55%" },
      { side: "defender", fromNodeId: "judo-turn-throw-lane", toNodeId: "judo-fp-uke-counters", kind: "attack", trigger: "Tori swings uchi-mata between uke's legs.", label: "Uchi-mata-sukashi", moveId: "uchi-mata-sukashi", confidence: 85, source: "F S12 85%" },
      { side: "defender", fromNodeId: "judo-turn-throw-lane", toNodeId: "judo-forward-pressure", kind: "recovery", trigger: "Tori's tai-otoshi leg is visible before the pull.", label: "Step over the tai-otoshi leg", confidence: 60, source: "I 60%" },
    ],
  },
  "judo-small-reap-renraku-chain": {
    nodes: [
      { id: "judo-sr-uke-counters", label: "Uke counters the reap", practice: "Judo", summary: "Uke lifts or rides the reaping leg and turns it back on tori.", moveIds: ["kouchi-gaeshi", "ouchi-gaeshi", "uchi-mata-sukashi"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "judo-small-reap-threat", toNodeId: "judo-sr-uke-counters", kind: "attack", trigger: "Kouchi is a probe with no kuzushi; uke lifts the reaped foot and turns.", label: "Kouchi-gaeshi", moveId: "kouchi-gaeshi", confidence: 80, source: "F S16 80%" },
      { side: "defender", fromNodeId: "judo-uke-retreats", toNodeId: "judo-sr-uke-counters", kind: "attack", trigger: "Tori follows with ouchi while uke is still balanced.", label: "Ouchi-gaeshi", moveId: "ouchi-gaeshi", confidence: 75, source: "F S17 75%" },
      { side: "defender", fromNodeId: "judo-uke-forward-loaded", toNodeId: "judo-sr-uke-counters", kind: "attack", trigger: "Uke senses the uchi-mata after the back-reaps.", label: "Uchi-mata-sukashi", moveId: "uchi-mata-sukashi", confidence: 80, source: "F S12 80%" },
    ],
  },
  "judo-kaeshi-waza-chain": {
    nodes: [
      { id: "judo-kaeshi-newaza", label: "Counter fails into ne-waza", practice: "Judo", summary: "Both land with no score; the first to settle a pin wins the exchange.", moveIds: ["kesa-gatame", "yoko-shiho-gatame"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "judo-counter-leg", toNodeId: "judo-kaeshi-newaza", kind: "transition", trigger: "The kaeshi lands both players with no score.", label: "Follow straight into osaekomi", moveId: "kesa-gatame", confidence: 65, source: "I (J1 Art.10 transition rule supports it) 65%" },
      { side: "defender", fromNodeId: "judo-counter-hip", toNodeId: "judo-kaeshi-newaza", kind: "transition", trigger: "Ushiro-/utsuri-goshi lifts but drops short.", label: "Turn in on landing and pin", moveId: "yoko-shiho-gatame", confidence: 55, source: "I 55%" },
      { side: "defender", fromNodeId: "judo-counter-void", toNodeId: "judo-uke-attacks", kind: "recovery", trigger: "The thrower feels the void and keeps the hikite tight.", label: "Re-base, don't re-swing", confidence: 65, source: "F (fallback text already in uchi-mata DV) 65%" },
    ],
  },
  "judo-newaza-control-chain": {
    nodes: [
      { id: "judo-pin-broken", label: "Osaekomi broken", practice: "Judo", summary: "Uke turns to the belly, entangles a leg, or reverses; the hold-down clock stops (toketa).", moveIds: ["kesa-gatame-escape", "half-guard-bottom", "turtle", "armbar-hitchhiker-escape"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "judo-side-pin", toNodeId: "judo-pin-broken", kind: "recovery", trigger: "Tori's weight drifts toward uke's head in kesa.", label: "Bridge and roll over the trapped-arm side", moveId: "kesa-gatame-escape", confidence: 80, source: "F S18; S19; S20 80%" },
      { side: "defender", fromNodeId: "judo-side-pin", toNodeId: "judo-pin-broken", kind: "recovery", trigger: "Uke gets the legs around one of tori's legs.", label: "Leg entangle = toketa", moveId: "half-guard-bottom", confidence: 85, source: "F J1 Art.19 osaekomi definition; S24 85%" },
      { side: "defender", fromNodeId: "judo-side-pin", toNodeId: "judo-pin-broken", kind: "recovery", trigger: "The head control slips and uke can turn face-down.", label: "Turn to the belly (turtle)", moveId: "turtle", confidence: 80, source: "F J1 (uke must be on the back for osaekomi) 80%" },
      { side: "defender", fromNodeId: "judo-arm-isolation", toNodeId: "judo-pin-broken", kind: "recovery", trigger: "Juji-gatame is set but the elbow line is not yet straight.", label: "Thumb up, turn toward tori's legs", moveId: "armbar-hitchhiker-escape", confidence: 75, source: "F D1 75%" },
    ],
  },
  "judo-tachi-to-newaza-chain": {
    nodes: [
    ],
    edges: [
      { side: "defender", fromNodeId: "judo-throw-landing", toNodeId: "judo-throw-landing", kind: "recovery", trigger: "Uke lands on the side and posts a hand at once.", label: "Stand up (back to tachi-waza; leg-grab rules apply again)", confidence: 65, source: "F J1 Art.10(B); J6 65%" },
      { side: "defender", fromNodeId: "judo-transition-arm", toNodeId: "judo-throw-landing", kind: "recovery", trigger: "The sleeve grip is kept but uke clasps hands before the roll.", label: "Clasp hands and turn to the knees", moveId: "turtle", confidence: 60, source: "I 60% (NEW id: turtle)" },
    ],
  },
  "bjj-closed-guard-chain": {
    nodes: [
      { id: "bjj-guard-opened", label: "Guard opened by top", practice: "Jiu-Jitsu", summary: "The top player postured and opened the ankles; now passing.", moveIds: ["closed-guard-break", "knee-cut-pass", "leg-drag"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "bjj-closed-guard-bottom", toNodeId: "bjj-guard-opened", kind: "transition", trigger: "Top gets upright posture with hands on hips or biceps before you break it.", label: "Stand (or kneel) and open the guard", moveId: "closed-guard-break", confidence: 85, source: "F D5; D6 85%" },
      { side: "defender", fromNodeId: "bjj-situp-lane", toNodeId: "bjj-closed-guard-bottom", kind: "recovery", trigger: "You sit up for the hip bump.", label: "Sprawl the hips back, don't post the hand", confidence: 70, source: "F B1; B2 (posting gives the kimura) 70%" },
      { side: "defender", fromNodeId: "bjj-arm-split", toNodeId: "bjj-guard-opened", kind: "recovery", trigger: "One arm is in, one is out, and the leg climbs.", label: "Posture, elbow in, stack and pass", moveId: "triangle-defense", confidence: 80, source: "F B10; B11 80% (NEW id)" },
      { side: "defender", fromNodeId: "bjj-arm-split", toNodeId: "bjj-guard-opened", kind: "recovery", trigger: "The armbar is set before the elbow is straight.", label: "Stack and keep the elbow bent", moveId: "armbar-stack-defense", confidence: 75, source: "F D2 75% (NEW id)" },
      { side: "defender", fromNodeId: "bjj-posted-arm", toNodeId: "bjj-closed-guard-bottom", kind: "recovery", trigger: "The figure-four grip lands on the posted arm.", label: "Grip own belt, elbow tight", moveId: "kimura-defense", confidence: 75, source: "F D3; D4 75% (NEW id)" },
      { side: "defender", fromNodeId: "bjj-posted-arm", toNodeId: "bjj-guard-opened", kind: "recovery", trigger: "The arm wraps the neck as you drive forward.", label: "Two-on-one the choking wrist, posture up", moveId: "guillotine-defense", confidence: 60, source: "F D5 (posture neutralises guillotine) 60% (NEW id)" },
      { side: "defender", fromNodeId: "bjj-stacked-triangle", toNodeId: "bjj-guard-opened", kind: "recovery", trigger: "The leg swings over the trapped shoulder.", label: "Forward roll out of the omoplata", moveId: "omoplata-defense", confidence: 75, source: "F D11 75% (NEW id)" },
    ],
  },
  "bjj-half-guard-chain": {
    nodes: [
    ],
    edges: [
      { side: "defender", fromNodeId: "bjj-half-guard-bottom", toNodeId: "bjj-half-guard-top", kind: "transition", trigger: "The bottom player's knee shield is up but the shoulders are flat.", label: "Crossface and underhook to flatten", confidence: 65, source: "F B7; B8 (counters assume this pressure) 65%" },
      { side: "defender", fromNodeId: "bjj-guard-rebuild", toNodeId: "bjj-half-guard-top", kind: "transition", trigger: "The bottom player reaches for closed guard but the hips stay square.", label: "Re-pin the knee line before the legs lock", confidence: 55, source: "I 55%" },
    ],
  },
  "bjj-top-control-chain": {
    nodes: [
      { id: "bjj-top-lost", label: "Bottom recovers", practice: "Jiu-Jitsu", summary: "Guard, half guard or turtle recovered from under the pin.", moveIds: ["side-control-hip-escape", "elbow-escape", "upa-escape", "knee-on-belly-escape", "turtle"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "bjj-side-control-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "Frames hold and a knee fits into the space.", label: "Hip escape to guard", moveId: "side-control-hip-escape", confidence: 85, source: "F B14; D14 85%" },
      { side: "defender", fromNodeId: "bjj-side-control-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "The near hip is unblocked and the bottom player can turn away.", label: "Turn to the knees (turtle)", moveId: "turtle", confidence: 65, source: "F D13 65%" },
      { side: "defender", fromNodeId: "bjj-knee-on-belly-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "The knee floats and the bottom player blocks knee and hip.", label: "Push, shrimp, recover the knee", moveId: "knee-on-belly-escape", confidence: 75, source: "F D7; D8 75%" },
      { side: "defender", fromNodeId: "bjj-mount-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "Top leans or posts high and one arm and foot can be trapped.", label: "Upa (trap and roll)", moveId: "upa-escape", confidence: 85, source: "F B16 85%" },
      { side: "defender", fromNodeId: "bjj-mount-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "Top sits heavy and still; the bottom player frames the hip.", label: "Elbow-knee escape", moveId: "elbow-escape", confidence: 85, source: "F B13 85%" },
      { side: "defender", fromNodeId: "bjj-mount-top", toNodeId: "bjj-top-lost", kind: "recovery", trigger: "The mounted armbar swings before the elbow is straight.", label: "Hitchhiker escape", moveId: "armbar-hitchhiker-escape", confidence: 70, source: "F D1 70%" },
    ],
  },
  "bjj-escape-chain": {
    nodes: [
      { id: "bjj-esc-top-holds", label: "Top keeps the pin", practice: "Jiu-Jitsu", summary: "The top player answered the escape and is pinning again.", moveIds: ["mount", "kesa-gatame", "north-south", "knee-on-belly"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "bjj-mount-bottom", toNodeId: "bjj-esc-top-holds", kind: "transition", trigger: "The bottom player traps an arm and bridges.", label: "Post the free hand wide, keep the hips low", moveId: "mount", confidence: 70, source: "F B16 70%" },
      { side: "defender", fromNodeId: "bjj-mount-bottom", toNodeId: "bjj-esc-top-holds", kind: "transition", trigger: "The elbow frame pushes your knee to start the elbow escape.", label: "Switch hips toward kesa before the knee slides through", moveId: "kesa-gatame", confidence: 50, source: "F D16 (forum) 50%" },
      { side: "defender", fromNodeId: "bjj-side-control-bottom", toNodeId: "bjj-esc-top-holds", kind: "transition", trigger: "The bottom player shrimps to insert a knee.", label: "Block the hip, switch to north-south", moveId: "north-south", confidence: 65, source: "F D13 65%" },
      { side: "defender", fromNodeId: "bjj-side-control-bottom", toNodeId: "bjj-esc-top-holds", kind: "transition", trigger: "The frame lands on your neck and the hips move out.", label: "Step up to knee-on-belly", moveId: "knee-on-belly", confidence: 60, source: "F D13 60%" },
      { side: "defender", fromNodeId: "bjj-back-bottom", toNodeId: "bjj-esc-top-holds", kind: "transition", trigger: "The escape slides to the mat side and turns in.", label: "Follow over the top to mount", moveId: "mount", confidence: 65, source: "F B17; B18 65%" },
    ],
  },
  "bjj-back-control-chain": {
    nodes: [
      { id: "bjj-back-escaped", label: "Back escaped", practice: "Jiu-Jitsu", summary: "Hooks cleared, hips on the mat, turned in.", moveIds: ["back-escape", "closed-guard"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "bjj-choke-lane", toNodeId: "bjj-back-control-bottom-defense", kind: "recovery", trigger: "The choking arm slides across the throat.", label: "Two-on-one the choking hand, chin down", moveId: "back-escape", confidence: 85, source: "F B15; B17 85%" },
      { side: "defender", fromNodeId: "bjj-back-control-bottom-defense", toNodeId: "bjj-back-escaped", kind: "recovery", trigger: "The hand fight holds and the bottom hook is loose.", label: "Clear the hook, shoulders to the mat, turn in", moveId: "back-escape", confidence: 80, source: "F B17; B18 80%" },
    ],
  },
  "bjj-escape-to-offense-loop": {
    nodes: [
      { id: "bjj-loop-top-flattens", label: "Top flattens the escape", practice: "Jiu-Jitsu", summary: "The top player stops the loop before the sweep.", moveIds: ["knee-cut-pass", "mount"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "bjj-loop-half-guard", toNodeId: "bjj-loop-top-flattens", kind: "transition", trigger: "Half guard is recovered but there is no underhook yet.", label: "Crossface, flatten, knee cut", moveId: "knee-cut-pass", confidence: 65, source: "F B7; B8 (their counters assume this pass) 65%" },
      { side: "defender", fromNodeId: "bjj-loop-butterfly", toNodeId: "bjj-loop-top-flattens", kind: "recovery", trigger: "The butterfly hook starts to lift.", label: "Post the leg and hand wide on the sweep side", confidence: 65, source: "F B24 (describes this defense, then how to beat it) 65%" },
      { side: "defender", fromNodeId: "bjj-loop-mount-bottom", toNodeId: "bjj-loop-top-flattens", kind: "recovery", trigger: "The arm and foot on one side are trapped.", label: "Free the trapped side's hand to post", moveId: "mount", confidence: 70, source: "F B16 70%" },
    ],
  },
  "bjj-knee-on-belly-attack-chain": {
    nodes: [
      { id: "bjj-kob-escaped", label: "Knee-on-belly escaped", practice: "Jiu-Jitsu", summary: "Knee pushed off, hips out, guard or half guard recovered.", moveIds: ["knee-on-belly-escape", "half-guard-bottom"] },
    ],
    edges: [
      { side: "defender", fromNodeId: "bjj-kob-pressure", toNodeId: "bjj-kob-escaped", kind: "recovery", trigger: "The knee lifts slightly and a hand can block the knee and the other the hip/ankle.", label: "Block, shrimp, knee in", moveId: "knee-on-belly-escape", confidence: 80, source: "F D7; D8 80%" },
      { side: "defender", fromNodeId: "bjj-kob-pressure", toNodeId: "bjj-kob-escaped", kind: "recovery", trigger: "Gi grips are available and the top player's base is narrow.", label: "Grip and turn in to deep half", moveId: "half-guard-bottom", confidence: 60, source: "F D8 (excerpt: gi grips into deep half) 60%" },
      { side: "defender", fromNodeId: "bjj-kob-arm-push", toNodeId: "bjj-kob-pressure", kind: "recovery", trigger: "You feel the armbar coming off your push.", label: "Stop straight-arm pushing; elbows in, push with the forearm frame", confidence: 70, source: "F B19; B20 (the push is what the armbar uses) 70%" },
      { side: "defender", fromNodeId: "bjj-kob-collar", toNodeId: "bjj-kob-escaped", kind: "recovery", trigger: "Both collar grips are in for the baseball-bat choke.", label: "Turn toward the knee before the rotation finishes", confidence: 55, source: "I 55%" },
    ],
  },
};

/** Existing edges that are really the other player's action (research §4.1). */
export const defenderRetags: { clusterId: string; fromNodeId: string; toNodeId: string }[] = [
  { clusterId: "bjj-half-guard-chain", fromNodeId: "bjj-half-guard-bottom", toNodeId: "bjj-half-guard-top" },
  { clusterId: "bjj-half-guard-chain", fromNodeId: "bjj-half-guard-top", toNodeId: "bjj-top-pass-finish" },
  { clusterId: "bjj-back-control-chain", fromNodeId: "bjj-back-control-top", toNodeId: "bjj-back-control-bottom-defense" },
  { clusterId: "judo-kaeshi-waza-chain", fromNodeId: "judo-counter-leg", toNodeId: "judo-uke-attacks" },
];

/** Video changes. "replace" drops the move's existing videos; "insert-first" puts these before them (the first video is the one embedded). */
export const videoUpdates: Record<string, { mode: "add" | "replace" | "insert-first"; items: MoveResource[] }> = {
  "sasae-tsurikomi-ashi": { mode: "replace", items: [
    { label: "Official Kodokan demo — Sasae-tsurikomi-ashi", url: "https://www.youtube.com/watch?v=699i--pvYmE", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "osoto-gari": { mode: "replace", items: [
    { label: "Official Kodokan demo — O-soto-gari", url: "https://www.youtube.com/watch?v=c-A_nP7mKAc", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "half-guard-bottom": { mode: "add", items: [
    { label: "Knee Shield Half Guard Basics", url: "https://www.youtube.com/watch?v=q_ND-09HiWg", source: "MMA Leech (YouTube)", kind: "video" },
  ] },
  "back-control": { mode: "add", items: [
    { label: "Back Concepts: Mastering Control with Seatbelt and Hooks!", url: "https://www.youtube.com/watch?v=GAE-tkdm0vY", source: "Avant-Garde BJJ (YouTube)", kind: "video" },
  ] },
  "rear-naked-choke": { mode: "add", items: [
    { label: "3 Effective Rear Naked Choke Variations You Should Know in BJJ", url: "https://www.youtube.com/watch?v=k-mGiboo9V0", source: "Chewjitsu (YouTube)", kind: "video" },
  ] },
  "closed-guard": { mode: "insert-first", items: [
    { label: "BJJ Closed Guard Principles", url: "https://www.youtube.com/watch?v=KKxD5kdOkk0", source: "Stephan Kesting (YouTube)", kind: "video" },
  ] },
  "knee-cut-pass": { mode: "add", items: [
    { label: "BJJ Basics: Passing the Half Guard Knee Cut", url: "https://www.youtube.com/watch?v=1guSnAAkPC0", source: "Ante Dzolic (YouTube)", kind: "video" },
  ] },
  "leg-drag": { mode: "add", items: [
    { label: "Basic leg drag pass", url: "https://www.youtube.com/watch?v=NPM9xwEurts", source: "BJJ4Breakfast (YouTube)", kind: "video" },
  ] },
  "side-control": { mode: "add", items: [
    { label: "How to Hold Side Control Concepts (Hips, Shoulders, Neck)", url: "https://www.youtube.com/watch?v=5dRzDEnFTqY", source: "Chewjitsu (YouTube)", kind: "video" },
  ] },
  "north-south": { mode: "add", items: [
    { label: "North South Position Details", url: "https://www.youtube.com/watch?v=7yLV8MRp6Vc", source: "Tips for Crushing Pressure (YouTube)", kind: "video" },
  ] },
  "super-chill-cross-side": { mode: "add", items: [
    { label: "Henry Akins - No Gi Side Control Top Game - Super Chill Position Concepts   (week 2)", url: "https://www.youtube.com/watch?v=kPer7m9quiA", source: "Black Dragon BJJ  / Cobra Kai Karate Dungannon (YouTube)", kind: "video" },
  ] },
  "paper-cutter-choke": { mode: "add", items: [
    { label: "Paper Cutter Choke by Jeff Glover", url: "https://www.youtube.com/watch?v=T46fOa6N4eE", source: "BJJ Fanatics (YouTube)", kind: "video" },
  ] },
  "cross-side-crucifix": { mode: "add", items: [
    { label: "BJJ CRUCIFIX: Isolating The Near Arm With Top Leg by Gordon Ryan", url: "https://www.youtube.com/watch?v=rh7TUm0ysww", source: "BJJ Fanatics (YouTube)", kind: "video" },
  ] },
  "cross-side-wrist-lock": { mode: "add", items: [
    { label: "Low Risk, High Reward Wrist Lock from Side Control (If They Frame)", url: "https://www.youtube.com/watch?v=NnQGrV6eA9U", source: "Chewjitsu (YouTube)", kind: "video" },
  ] },
  "knee-on-belly": { mode: "add", items: [
    { label: "Knee On Stomach - Concepts & Principles", url: "https://www.youtube.com/watch?v=sSmjbsEa2gA", source: "JeanJacquesMachado (YouTube)", kind: "video" },
  ] },
  "mount": { mode: "add", items: [
    { label: "How to Stop Losing Mount In BJJ (And Add More Pressure On Top)", url: "https://www.youtube.com/watch?v=_1CrMowmTwc", source: "Chewjitsu (YouTube)", kind: "video" },
  ] },
  "side-control-americana": { mode: "add", items: [
    { label: "Slickest way to set up the Americana from side control!", url: "https://www.youtube.com/watch?v=F7fcbptewRQ", source: "Matt Arroyo Jiu Jitsu (YouTube)", kind: "video" },
  ] },
  "side-control-kimura": { mode: "add", items: [
    { label: "Increase Your Success with Kimura from Side Control", url: "https://www.youtube.com/watch?v=SUgrQp558qA", source: "Chewjitsu (YouTube)", kind: "video" },
  ] },
  "side-control-straight-armbar": { mode: "add", items: [
    { label: "Straight Armlock From Side Control: I Get Everyone With This!", url: "https://www.youtube.com/watch?v=iPnQx-6RYpU", source: "Roger Gracie TV (YouTube)", kind: "video" },
  ] },
  "side-control-triangle": { mode: "add", items: [
    { label: "The Side Control Triangle Everyone Asks Me to Teach", url: "https://www.youtube.com/watch?v=M0H3r6yg6lA", source: "Brandon Mccaghren (YouTube)", kind: "video" },
  ] },
  "mounted-armbar": { mode: "insert-first", items: [
    { label: "BJJ For Beginners: How to Apply an Armbar from Mount Position", url: "https://www.youtube.com/watch?v=6W5eTSsM6EY", source: "Alliance Jiu Jitsu (YouTube)", kind: "video" },
  ] },
  "ezekiel-choke": { mode: "add", items: [
    { label: "Ezekiel Choke From Mount", url: "https://www.youtube.com/watch?v=dy5zpktYMa0", source: "Lucas Lepri Brazilian Jiu Jitsu & Fitness (YouTube)", kind: "video" },
  ] },
  "kesa-leg-americana": { mode: "replace", items: [
    { label: "High Percentage Submission Attacks from Kesa Gatame", url: "https://www.youtube.com/watch?v=nKITSItbeyM&t=66s", source: "Stephan Kesting (YouTube)", kind: "video" },
  ] },
  "kesa-leg-straight-armbar": { mode: "replace", items: [
    { label: "High Percentage Submission Attacks from Kesa Gatame", url: "https://www.youtube.com/watch?v=nKITSItbeyM&t=85s", source: "Stephan Kesting (YouTube)", kind: "video" },
  ] },
  "kesa-kneebar": { mode: "replace", items: [
    { label: "High Percentage Submission Attacks from Kesa Gatame", url: "https://www.youtube.com/watch?v=nKITSItbeyM&t=144s", source: "Stephan Kesting (YouTube)", kind: "video" },
  ] },
  "north-south-triangle": { mode: "add", items: [
    { label: "North South Into A Triangle", url: "https://www.youtube.com/watch?v=Euv1dbDRpuQ", source: "The Grappling Academy (YouTube)", kind: "video" },
  ] },
  "north-south-choke": { mode: "insert-first", items: [
    { label: "How to Finish North South Choke (And Common Mistakes to Avoid)", url: "https://www.youtube.com/watch?v=fyqluZ0CAXI", source: "Chewjitsu (YouTube)", kind: "video" },
  ] },
  "seoi-otoshi": { mode: "add", items: [
    { label: "Official Kodokan demo — Seoi-otoshi", url: "https://www.youtube.com/watch?v=vu1TMVNnq34", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "okuri-eri-jime": { mode: "add", items: [
    { label: "Official Kodokan demo — Okuri-eri-jime", url: "https://www.youtube.com/watch?v=EiqyoVcIAi8", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "kimura-from-turtle": { mode: "replace", items: [
    { label: "Attacking the Kimura from the top turtle position", url: "https://www.youtube.com/watch?v=OCLcRT-T6v8", source: "ATT ORLANDO (YouTube)", kind: "video" },
  ] },
  "upa-escape": { mode: "add", items: [
    { label: "How to Escape the Mount - Why your UPA fails", url: "https://www.youtube.com/watch?v=IgYot9fcBh0", source: "JeanJacquesMachado (YouTube)", kind: "video" },
  ] },
  "elbow-escape": { mode: "add", items: [
    { label: "The tried and true head-to-knee mount escape", url: "https://www.youtube.com/watch?v=8yo1SIJ8RYY", source: "JeanJacquesMachado (YouTube)", kind: "video" },
  ] },
  "side-control-hip-escape": { mode: "add", items: [
    { label: "Escape Side Control Using Shrimp  Knee Shield   To Guard Recovery", url: "https://www.youtube.com/watch?v=pi1D10mCDFw", source: "Emerge Jiu Jitsu (YouTube)", kind: "video" },
  ] },
  "back-escape": { mode: "add", items: [
    { label: "Explain back control escape like I'm 5 years old", url: "https://www.youtube.com/watch?v=3Jd2llamfl8", source: "JeanJacquesMachado (YouTube)", kind: "video" },
  ] },
  "uchi-mata-sukashi": { mode: "add", items: [
    { label: "Official Kodokan demo — Uchi-mata-sukashi", url: "https://www.youtube.com/watch?v=V-RS3uhtVWM", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "osoto-gaeshi": { mode: "add", items: [
    { label: "Official Kodokan demo — O-soto-gaeshi", url: "https://www.youtube.com/watch?v=8ZjM3X_EANo", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "tsubame-gaeshi": { mode: "add", items: [
    { label: "Official Kodokan demo — Tsubame-gaeshi", url: "https://www.youtube.com/watch?v=GwweWqqFB5g", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "kouchi-gaeshi": { mode: "add", items: [
    { label: "Official Kodokan demo — Ko-uchi-gaeshi", url: "https://www.youtube.com/watch?v=_MWAdYi_LC4", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "ouchi-gaeshi": { mode: "add", items: [
    { label: "Official Kodokan demo — O-uchi-gaeshi", url: "https://www.youtube.com/watch?v=dCyZTXyjIXE", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "harai-goshi-gaeshi": { mode: "add", items: [
    { label: "Official Kodokan demo — Harai-goshi-gaeshi", url: "https://www.youtube.com/watch?v=4U3It-7PPsc", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "ushiro-goshi": { mode: "add", items: [
    { label: "Official Kodokan demo — Ushiro-goshi", url: "https://www.youtube.com/watch?v=ORIYstuxYT8", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "utsuri-goshi": { mode: "add", items: [
    { label: "Official Kodokan demo — Utsuri-goshi", url: "https://www.youtube.com/watch?v=4pQd_bEnlf0", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "ashi-guruma": { mode: "add", items: [
    { label: "Official Kodokan demo — Ashi-guruma", url: "https://www.youtube.com/watch?v=ROeayhvom9U", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "kosoto-gake": { mode: "add", items: [
    { label: "Official Kodokan demo — Ko-soto-gake", url: "https://www.youtube.com/watch?v=8b6kY4s4zH4", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "sumi-gaeshi": { mode: "add", items: [
    { label: "Official Kodokan demo — Sumi-gaeshi", url: "https://www.youtube.com/watch?v=5VhduA5xkbA", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "yoko-shiho-gatame": { mode: "add", items: [
    { label: "Official Kodokan demo — Yoko-shiho-gatame", url: "https://www.youtube.com/watch?v=TT7XJVSEQxA", source: "KODOKAN YouTube", kind: "video" },
  ] },
  "guard-kimura": { mode: "add", items: [
    { label: "Kimura From Closed Guard For White Belts (Small Details To Improve Success)", url: "https://www.youtube.com/watch?v=mVkKOPNGvjA", source: "Chewjitsu (YouTube)", kind: "video" },
  ] },
  "guillotine-choke": { mode: "add", items: [
    { label: "Guillotine Choke from Full Guard (Every White Belt Should Know This One)", url: "https://www.youtube.com/watch?v=UbcqJETDUY8", source: "Chewjitsu (YouTube)", kind: "video" },
  ] },
  "omoplata": { mode: "add", items: [
    { label: "How To Omoplata From Bottom Full Guard", url: "https://www.youtube.com/watch?v=t6K1eW9PugI", source: "YouTube", kind: "video" },
  ] },
  "kob-far-side-armbar": { mode: "add", items: [
    { label: "Mastering the Far Side Armbar from Knee on Belly", url: "https://www.youtube.com/watch?v=QJ_rrVbdDDw", source: "Tarik BJJ (YouTube)", kind: "video" },
  ] },
  "baseball-bat-choke": { mode: "add", items: [
    { label: "Baseball Bat Choke From Knee on Belly by Bernardo Faria", url: "https://www.youtube.com/watch?v=YUcw3VoIV94", source: "BJJ Fanatics (YouTube)", kind: "video" },
  ] },
};
