export type Practice = "Judo" | "Jiu-Jitsu";
export type MoveCategory =
  | "Throw"
  | "Hold-down"
  | "Choke"
  | "Arm lock"
  | "Leg lock"
  | "Sweep"
  | "Pass"
  | "Position"
  | "Escape";
export type MoveDifficulty = "Beginner" | "Intermediate";
export type MoveSection =
  | "Nage-waza"
  | "Katame-waza"
  | "Guard"
  | "Passing"
  | "Pins"
  | "Back control"
  | "Submissions"
  | "Escapes";
export type MoveFamily = string;
export type KuzushiDirection =
  | "forward"
  | "backward"
  | "left"
  | "right"
  | "forward-right"
  | "forward-left"
  | "backward-right"
  | "backward-left";

export type DiagramMarker = {
  label: string;
  x: number;
  y: number;
};

export type MoveDiagram = {
  pose: "throw-entry" | "hip-throw" | "foot-sweep" | "ground-pin" | "choke" | "arm-lock";
  markers: DiagramMarker[];
  cue: string;
};

export type MoveResource = {
  label: string;
  url: string;
  source: string;
  kind: "video" | "reference";
};

export type DecisionCue =
  | "step"
  | "block"
  | "lateral"
  | "ankle"
  | "wide-base"
  | "posture-up"
  | "arm-split"
  | "transition";

export type DecisionBranch = {
  /** "defender" = the other player's answer; missing = attacker (the protagonist). */
  side?: "attacker" | "defender";
  /** Research confidence %, when the item came from a research doc. */
  confidence?: number;
  source?: string;
  cue?: DecisionCue;
  trigger: string;
  action: string;
  moveId?: string;
  leadsTo?: string;
};

export type DecisionView = {
  title: string;
  fromPosition: string;
  actionPotential: string;
  branches: DecisionBranch[];
  fallback?: string;
};

export type FlowEdgeKind = "attack" | "transition" | "recovery";

export type PositionFlowNode = {
  id: string;
  label: string;
  practice: Practice;
  summary: string;
  tags?: string[];
  moveIds: string[];
};

export type PositionFlowEdge = {
  /** "defender" = the other player's answer; missing = attacker (the protagonist). */
  side?: "attacker" | "defender";
  /** Research confidence %, when the item came from a research doc. */
  confidence?: number;
  source?: string;
  fromNodeId: string;
  toNodeId: string;
  trigger: string;
  label: string;
  kind: FlowEdgeKind;
  moveId?: string;
};

export type PositionFlowCluster = {
  id: string;
  title: string;
  practice: Practice;
  summary: string;
  rootNodeId: string;
  nodes: PositionFlowNode[];
  edges: PositionFlowEdge[];
};

export type Move = {
  id: string;
  practice?: Practice;
  alsoPracticedIn?: Practice[];
  name: string;
  japaneseName: string;
  imageSrc?: string;
  fromPositionIds?: string[];
  primaryKuzushiDirection?: KuzushiDirection;
  secondaryKuzushiDirection?: KuzushiDirection;
  section: MoveSection;
  family: MoveFamily;
  category: MoveCategory;
  difficulty: MoveDifficulty;
  situationTags: string[];
  shortDescription: string;
  setup: string;
  steps: string[];
  commonMistakes: string[];
  safetyNotes: string[];
  keyPrinciples: string[];
  setupForIds?: string[];
  /** Moves that lead into this one (shown as "Follows from"). */
  followsFromIds?: string[];
  /** Moves this one counters (shown as "Counters"). */
  counterToIds?: string[];
  /** Follow-ups to try when this move is defended (shown as "If defended, look for"). */
  ifDefendedIds?: string[];
  /** Real counters to this move. Usually derived from other moves' counterToIds; list here only extras. */
  counteredByIds?: string[];
  worksWellWithIds?: string[];
  relatedMoveIds: string[];
  alternativeMoveIds: string[];
  decisionView?: DecisionView;
  diagram: MoveDiagram;
  resources: MoveResource[];
};

export type RoadmapGroup = {
  family: MoveFamily;
  moves: string[];
};

export type UserMoveProgress = {
  favorite: boolean;
  studied: boolean;
  lastViewedAt?: string;
  classNotes?: string;
};

export type MoveProgressMap = Record<string, UserMoveProgress>;

export type LibraryFilters = {
  practice: "All" | Practice;
  search: string;
  category: "All" | MoveCategory;
  difficulty: "All" | MoveDifficulty;
  situation: "All" | "Standing" | "Groundwork";
  training: "All" | "Gi" | "No-gi";
  kuzushi: "All" | KuzushiDirection;
  positionBucketId: string;
  flowClusterId: string;
  favoritesOnly: boolean;
  studiedOnly: boolean;
};
