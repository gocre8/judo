import { diagramMoveIds } from "@/data/diagrams";
import { Move } from "@/lib/types";

type PositionFallbackImage = {
  src: string;
  label: string;
};

function getPractice(move: Move) {
  return move.practice ?? "Judo";
}

export function hasDedicatedMoveImage(move: Move) {
  return Boolean(move.imageSrc && !isAbstractPlaceholder(move.imageSrc));
}

export function getPositionFallbackImage(move: Move): PositionFallbackImage | null {
  const practice = getPractice(move);

  if (move.situationTags.includes("Standing")) {
    return {
      src: "/position-fallbacks/standing.svg",
      label: "Standing study board",
    };
  }

  if (practice === "Judo" && move.situationTags.includes("Groundwork")) {
    return {
      src: "/position-fallbacks/judo-newaza.svg",
      label: "Judo ne-waza study board",
    };
  }

  if (
    practice === "Jiu-Jitsu" &&
    (move.family === "Closed guard" ||
      move.situationTags.includes("Closed guard") ||
      move.id === "closed-guard")
  ) {
    return {
      src: "/position-fallbacks/closed-guard.svg",
      label: "Closed guard position board",
    };
  }

  if (
    practice === "Jiu-Jitsu" &&
    (move.family === "Half guard" || move.situationTags.includes("Half guard"))
  ) {
    return {
      src: "/position-fallbacks/half-guard.svg",
      label: "Half guard position board",
    };
  }

  if (
    practice === "Jiu-Jitsu" &&
    (move.family === "Side control" ||
      move.family === "Side-control escapes" ||
      move.situationTags.includes("Side control bottom"))
  ) {
    return {
      src: "/position-fallbacks/side-control.svg",
      label: "Side control position board",
    };
  }

  if (
    practice === "Jiu-Jitsu" &&
    (move.family === "Mount" ||
      move.family === "Mount escapes" ||
      move.situationTags.includes("Mount bottom"))
  ) {
    return {
      src: "/position-fallbacks/mount.svg",
      label: "Mount position board",
    };
  }

  if (
    practice === "Jiu-Jitsu" &&
    (move.family === "Back control" ||
      move.family === "Back escapes" ||
      move.situationTags.includes("Back control bottom"))
  ) {
    return {
      src: "/position-fallbacks/back-control.svg",
      label: "Back control position board",
    };
  }

  return null;
}

// Abstract SVG boards (branch boards and position fallbacks) were too hard to read
// (Geoffrey, 2026-12-16), so they are no longer shown. Files are kept in public/.
export function isAbstractPlaceholder(src?: string) {
  return Boolean(src && src.endsWith(".svg"));
}

export function getEffectiveImage(move: Move) {
  if (move.imageSrc && !isAbstractPlaceholder(move.imageSrc)) {
    return {
      src: move.imageSrc,
      label: `${move.japaneseName} illustration`,
      kind: "dedicated" as const,
    };
  }

  // Drawn top-down diagrams (2026-12-16): shown only when there is no real image.
  if (diagramMoveIds.has(move.id)) {
    return {
      src: `/diagrams/${move.id}.svg`,
      label: `${move.name} diagram`,
      kind: "diagram" as const,
    };
  }

  const fallback = getPositionFallbackImage(move);

  if (!fallback || isAbstractPlaceholder(fallback.src)) {
    return null;
  }

  return {
    src: fallback.src,
    label: fallback.label,
    kind: "fallback" as const,
  };
}

export function hasFallbackPositionImage(move: Move) {
  return getEffectiveImage(move)?.kind === "fallback";
}
