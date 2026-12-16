"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { flowClusters } from "@/data/flows";
import { moveMap, moves } from "@/data/moves";
import type { DecisionBranch } from "@/lib/types";
import { getMovePracticeLabel } from "@/lib/practice-utils";

type QuizQuestion = {
  id: string;
  kind: "name" | "direction" | "flow" | "scenario";
  prompt: string;
  answer: string;
  moveId?: string;
  flowClusterId?: string;
  context?: string;
  options?: string[];
  explanation?: string;
};

type QuizMode = "all" | QuizQuestion["kind"];

const quizModes: [QuizMode, string][] = [
  ["all", "All"],
  ["scenario", "Scenarios"],
  ["name", "Names"],
  ["direction", "Directions"],
  ["flow", "Flows"],
];

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function branchAnswer(branch: DecisionBranch) {
  return branch.action;
}

function buildScenarioQuestions() {
  const questions: QuizQuestion[] = [];
  const answersByPractice = new Map<string, DecisionBranch[]>();

  for (const move of moves) {
    for (const branch of move.decisionView?.branches ?? []) {
      const pool = answersByPractice.get(getMovePracticeLabel(move)) ?? [];
      pool.push(branch);
      answersByPractice.set(getMovePracticeLabel(move), pool);
    }
  }

  for (const move of moves) {
    const view = move.decisionView;

    if (!view) {
      continue;
    }

    view.branches.forEach((branch, index) => {
      const answer = branchAnswer(branch);
      const siblings = view.branches.filter((_, i) => i !== index);
      const others = shuffle(answersByPractice.get(getMovePracticeLabel(move)) ?? []);
      const distractors: string[] = [];
      const usedMoveIds = new Set(branch.moveId ? [branch.moveId] : []);

      for (const candidate of [...shuffle(siblings), ...others]) {
        if (distractors.length === 3) break;
        const option = branchAnswer(candidate);
        // Skip duplicates and options naming the same move as another choice (would be ambiguous).
        if (option === answer || distractors.includes(option)) continue;
        if (candidate.moveId && usedMoveIds.has(candidate.moveId)) continue;
        if (candidate.moveId) usedMoveIds.add(candidate.moveId);
        distractors.push(option);
      }

      questions.push({
        id: `scenario-${move.id}-${index}`,
        kind: "scenario",
        context: `${move.name} · ${view.fromPosition}`,
        prompt: `${branch.trigger} What do you do?`,
        answer,
        options: shuffle([answer, ...distractors]),
        explanation: branch.leadsTo ? `Leads to: ${branch.leadsTo}` : undefined,
        moveId: branch.moveId ?? move.id,
      });
    });
  }

  return questions;
}

function buildQuizQuestions() {
  const questions: QuizQuestion[] = [...buildScenarioQuestions()];

  for (const move of moves) {
    questions.push({
      id: `name-${move.id}`,
      kind: "name",
      prompt: `What is the English name for ${move.japaneseName}?`,
      answer: move.name,
      moveId: move.id,
    });

    if (move.practice !== "Jiu-Jitsu" && move.primaryKuzushiDirection) {
      const secondary = move.secondaryKuzushiDirection
        ? ` Secondary: ${move.secondaryKuzushiDirection}.`
        : "";

      questions.push({
        id: `direction-${move.id}`,
        kind: "direction",
        prompt: `What is the primary kuzushi direction for ${move.name}?${secondary}`,
        answer: move.primaryKuzushiDirection,
        moveId: move.id,
      });
    }
  }

  for (const cluster of flowClusters) {
    for (const edge of cluster.edges) {
      const targetNode = cluster.nodes.find((node) => node.id === edge.toNodeId);

      if (!targetNode) {
        continue;
      }

      questions.push({
        id: `flow-${cluster.id}-${edge.fromNodeId}-${edge.toNodeId}-${edge.label}`,
        kind: "flow",
        prompt: `In ${cluster.title}, if ${edge.trigger.toLowerCase()} what is the next move or transition?`,
        answer: edge.moveId ? moveMap[edge.moveId]?.name ?? edge.label : edge.label,
        moveId: edge.moveId,
        flowClusterId: cluster.id,
      });
    }
  }

  return shuffle(questions);
}

export function QuizClient() {
  // Shuffle only in the browser so server and client HTML match on hydration.
  const [allQuestions, setAllQuestions] = useState<QuizQuestion[] | null>(null);
  useEffect(() => setAllQuestions(buildQuizQuestions()), []);
  const [mode, setMode] = useState<QuizMode>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const questions = useMemo(
    () =>
      !allQuestions
        ? []
        : mode === "all"
          ? allQuestions
          : allQuestions.filter((question) => question.kind === mode),
    [allQuestions, mode],
  );

  const current = questions[currentIndex];

  if (!allQuestions) {
    return (
      <section className="detail-panel quiz-card">
        <h3>Memory Check</h3>
        <p className="muted-label">Shuffling questions…</p>
      </section>
    );
  }

  if (!current) {
    return (
      <section className="detail-panel">
        <h3>No quiz questions yet</h3>
        <p>Add more moves or flow clusters and quiz prompts will grow automatically.</p>
      </section>
    );
  }

  return (
    <section className="detail-panel quiz-card">
      <div className="section-heading">
        <div>
          <h3>Memory Check</h3>
          <p>
            {current.kind === "name"
              ? "Name quiz"
              : current.kind === "direction"
                ? "Direction quiz"
                : current.kind === "scenario"
                  ? `Scenario quiz${score.total ? ` · ${score.right}/${score.total} correct` : ""}`
                  : "Flow quiz"}
          </p>
        </div>
        <span className="chip">
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      <div className="toggle-row" aria-label="Quiz mode">
        {quizModes.map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={mode === value ? "action-pill" : "toggle-button"}
            onClick={() => {
              setMode(value);
              setCurrentIndex(0);
              setRevealed(false);
              setPicked(null);
              setScore({ right: 0, total: 0 });
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="quiz-card__prompt">
        {current.context ? <p className="muted-label">{current.context}</p> : null}
        <p>{current.prompt}</p>
      </div>

      {current.options ? (
        <div className="quiz-options">
          {current.options.map((option) => {
            const state = !picked
              ? ""
              : option === current.answer
                ? " quiz-option--correct"
                : option === picked
                  ? " quiz-option--wrong"
                  : "";
            return (
              <button
                key={option}
                type="button"
                className={`quiz-option${state}`}
                disabled={Boolean(picked)}
                onClick={() => {
                  setPicked(option);
                  setRevealed(true);
                  setScore((value) => ({
                    right: value.right + (option === current.answer ? 1 : 0),
                    total: value.total + 1,
                  }));
                }}
              >
                {option}
              </button>
            );
          })}
        </div>
      ) : null}

      {revealed ? (
        <div className="quiz-card__answer">
          <strong>{picked ? (picked === current.answer ? "Correct" : "Not quite") : "Answer"}</strong>
          <p>{current.answer}</p>
          {current.explanation ? <p className="muted-label">{current.explanation}</p> : null}
          <div className="quick-links">
            {current.moveId ? (
              <Link className="text-link" href={`/moves/${current.moveId}`}>
                Open move
              </Link>
            ) : null}
            {current.flowClusterId ? (
              <Link className="text-link" href="/flows">
                Open flows
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="quick-links">
        {current.options ? null : (
          <button
            type="button"
            className="action-pill"
            onClick={() => setRevealed((value) => !value)}
          >
            {revealed ? "Hide answer" : "Show answer"}
          </button>
        )}
        <button
          type="button"
          className="action-pill action-pill--ghost"
          onClick={() => {
            setCurrentIndex((value) => (value + 1) % questions.length);
            setRevealed(false);
            setPicked(null);
          }}
        >
          Next question
        </button>
      </div>
    </section>
  );
}
