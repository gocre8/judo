import { Move } from "@/lib/types";

// IBJJF point values (General System of Rules). Points count only once the position is
// stabilized for 3 seconds. Submissions end the match; they are not scored with points.
// Same values for kids/juvenile divisions. Confidence ~95% for the point values,
// ~70% for the edge cases noted below. Source: https://ibjjf.com/books-videos

export type BjjScore = {
  points: number;
  scoredAs: string;
  note?: string;
};

export const IBJJF_RULES_URL = "https://ibjjf.com/books-videos";

const scoreById: Record<string, BjjScore> = {
  mount: { points: 4, scoredAs: "Mount", note: "Sitting on the torso facing the head, both knees or one knee and one foot on the mat." },
  "cross-grip-mount-control": { points: 4, scoredAs: "Mount", note: "Scored as mount; the grip itself adds nothing." },
  "back-control": { points: 4, scoredAs: "Back control", note: "Needs both hooks inside the thighs. A seat belt with no hooks scores 0." },
  "knee-on-belly": { points: 2, scoredAs: "Knee on belly", note: "Knee or shin on the belly or chest, other leg posted, opponent on their back." },
  "side-control": { points: 3, scoredAs: "Guard pass", note: "Holding side control scores nothing by itself; the 3 points are for passing the guard to get here." },
  "super-chill-cross-side": { points: 3, scoredAs: "Guard pass", note: "Only when reached by passing the guard; holding it adds nothing." },
  "north-south": { points: 3, scoredAs: "Guard pass", note: "Only when reached by passing the guard." },
  "kesa-gatame": { points: 3, scoredAs: "Guard pass", note: "Only when reached by passing the guard." },
  "yoko-shiho-gatame": { points: 3, scoredAs: "Guard pass", note: "Only when reached by passing the guard." },
  "knee-cut-pass": { points: 3, scoredAs: "Guard pass" },
  "leg-drag": { points: 3, scoredAs: "Guard pass" },
  "scissor-sweep": { points: 2, scoredAs: "Sweep", note: "Must start from guard and end on top." },
  "hip-bump-sweep": { points: 2, scoredAs: "Sweep", note: "Must start from guard and end on top." },
  "butterfly-sweep": { points: 2, scoredAs: "Sweep", note: "Must start from guard and end on top." },
  "upa-escape": { points: 0, scoredAs: "Reversal from mount", note: "Not a sweep, because it does not start from guard. ~70% confident; check with the referee or coach." },
};

const SACRIFICE_FAMILIES = new Set(["Ma-sutemi-waza", "Yoko-sutemi-waza"]);

/** IBJJF score for this move, or null when it does not score (submissions, bottom positions, escapes). */
export function getBjjScore(move: Move): BjjScore | null {
  const explicit = scoreById[move.id];
  if (explicit) return explicit;

  if (move.section === "Nage-waza") {
    if (SACRIFICE_FAMILIES.has(move.family)) {
      return {
        points: 2,
        scoredAs: "Sweep or takedown",
        note: "A sacrifice throw scores only if you finish on top and hold it. ~70% confident on how it is classified.",
      };
    }
    return { points: 2, scoredAs: "Takedown", note: "Only if you land on top and hold it for 3 seconds." };
  }

  return null;
}
