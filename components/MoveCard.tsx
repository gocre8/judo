import Link from "next/link";
import { MoveImage } from "@/components/MoveImage";
import { moveMap, moves } from "@/data/moves";
import { getMoveFlowClusters } from "@/lib/flow-utils";
import { getMovePracticeLabel } from "@/lib/practice-utils";
import { getCounteredByIds } from "@/lib/move-utils";
import { formatNameBreakdown } from "@/lib/judo-terms";
import { getBjjScore } from "@/lib/bjj-scoring";
import { KuzushiDirection, Move, UserMoveProgress } from "@/lib/types";

type MoveCardProps = {
  move: Move;
  progress?: UserMoveProgress;
  activeFlowClusterId?: string;
};

function getConnectionPreview(move: Move) {
  const seenIds = new Set<string>();
  const groups = [
    { label: "From", ids: move.fromPositionIds ?? [] },
    { label: "Sets up", ids: move.setupForIds ?? [] },
    { label: "Follows", ids: move.followsFromIds ?? [] },
    { label: "Counters", ids: move.counterToIds ?? [] },
    { label: "If defended", ids: move.ifDefendedIds ?? [] },
    { label: "Countered by", ids: getCounteredByIds(move, moves) },
    { label: "Works with", ids: move.worksWellWithIds ?? [] },
  ]
    .map((group) => ({
      label: group.label,
      moves: group.ids
        .filter((moveId, index, allIds) => allIds.indexOf(moveId) === index)
        .filter((moveId) => {
          if (seenIds.has(moveId)) {
            return false;
          }

          seenIds.add(moveId);
          return true;
        })
        .map((moveId) => moveMap[moveId])
        .filter(Boolean)
        .slice(0, 2),
    }))
    .filter((group) => group.moves.length > 0);

  if (groups.length > 0) {
    return groups.slice(0, 2);
  }

  const fallbackMoves = [...move.alternativeMoveIds, ...move.relatedMoveIds]
    .filter((moveId, index, allIds) => allIds.indexOf(moveId) === index)
    .map((moveId) => moveMap[moveId])
    .filter(Boolean)
    .slice(0, 2);

  return fallbackMoves.length > 0 ? [{ label: "Connects to", moves: fallbackMoves }] : [];
}

function getKuzushiArrow(direction?: KuzushiDirection) {
  switch (direction) {
    case "forward":
      return "↑";
    case "backward":
      return "↓";
    case "left":
      return "←";
    case "right":
      return "→";
    case "forward-right":
      return "↗";
    case "forward-left":
      return "↖";
    case "backward-right":
      return "↘";
    case "backward-left":
      return "↙";
    default:
      return null;
  }
}

function getKuzushiLabel(direction?: KuzushiDirection) {
  return direction ? direction.replace("-", " ") : null;
}

export function MoveCard({ move, progress, activeFlowClusterId }: MoveCardProps) {
  const connectionPreview = getConnectionPreview(move);
  const practice = move.practice ?? "Judo";
  const practiceLabel = getMovePracticeLabel(move);
  const flowMembership = getMoveFlowClusters(move.id);
  const activeFlowMembership = activeFlowClusterId
    ? flowMembership.find((cluster) => cluster.id === activeFlowClusterId)
    : null;
  const kuzushiArrow = practice === "Judo" ? getKuzushiArrow(move.primaryKuzushiDirection) : null;
  const secondaryKuzushiArrow =
    practice === "Judo" ? getKuzushiArrow(move.secondaryKuzushiDirection) : null;

  return (
    <Link href={`/moves/${move.id}`} className="move-card move-card--link">
      <MoveImage move={move} variant="card" />
      <div className="move-card__top">
        <div>
          <div className="move-card__title-row">
            <h3>{move.name}</h3>
            {kuzushiArrow ? (
              <span
                className="kuzushi-pair"
                aria-label={`Primary kuzushi direction ${getKuzushiLabel(move.primaryKuzushiDirection)}${move.secondaryKuzushiDirection ? `, secondary ${getKuzushiLabel(move.secondaryKuzushiDirection)}` : ""}`}
              >
                <span className="kuzushi-badge">{kuzushiArrow}</span>
                {secondaryKuzushiArrow ? <span className="kuzushi-badge kuzushi-badge--secondary">{secondaryKuzushiArrow}</span> : null}
              </span>
            ) : null}
          </div>
          <p className="muted-label">{move.japaneseName}</p>
          {formatNameBreakdown(move.japaneseName) ? (
            <p className="name-breakdown">{formatNameBreakdown(move.japaneseName)}</p>
          ) : null}
          <p className="muted-label">
            {practiceLabel} · {move.family}
            {getBjjScore(move) ? <span className="bjj-score__points bjj-score__points--small">{getBjjScore(move)?.points} pts</span> : null}
          </p>
        </div>
        <div className="pill-row" aria-label="Progress markers">
          {progress?.favorite ? <span>Favorite</span> : null}
          {progress?.studied ? <span>Studied</span> : null}
        </div>
      </div>
      <div className="move-card__meta">
        <span>{move.situationTags[0]}</span>
        <span aria-hidden="true">·</span>
        <span>{move.difficulty}</span>
      </div>
      {flowMembership.length > 0 ? (
        <div className="move-card__flow-meta">
          {activeFlowMembership ? (
            <span className="move-card__flow-badge move-card__flow-badge--active">Active lane</span>
          ) : null}
          {flowMembership.slice(0, 2).map((cluster) => (
            <span
              key={cluster.id}
              className={
                activeFlowMembership?.id === cluster.id
                  ? "move-card__flow-badge move-card__flow-badge--active"
                  : "move-card__flow-badge"
              }
            >
              {cluster.title}
            </span>
          ))}
        </div>
      ) : null}
      {connectionPreview.length > 0 ? (
        <div className="move-card__connections">
          {connectionPreview.map((group) => (
            <div key={group.label} className="move-card__connection-group">
              <span className="move-card__connection-label">{group.label}</span>
              <div className="move-card__connection-list">
                {group.moves.map((linkedMove) => (
                  <span key={linkedMove.id} className="move-card__connection-chip">
                    {linkedMove.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </Link>
  );
}
