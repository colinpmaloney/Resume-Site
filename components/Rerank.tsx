"use client";

import { useState } from "react";
import { questions, SENT } from "@/data/rag";

const shown = questions.filter((q) => q.passages.some((p) => p.evidence));
const ROWS = 20;
const mid = (rank: number) => ((rank - 0.5) / ROWS) * 100;

export default function Rerank() {
  const [index, setIndex] = useState(0);
  const { question, passages } = shown[index];
  const answer = passages.find((p) => p.evidence)!;
  const reached = answer.after <= SENT;

  return (
    <figure className="rerank">
      <div className="chips" role="group" aria-label="Questions">
        {shown.map((q, i) => (
          <button key={q.id} aria-pressed={i === index} onClick={() => setIndex(i)}>
            {q.question}
          </button>
        ))}
      </div>
      <p className="finding" aria-live="polite">
        {reached
          ? `Reranking moved the passage with the answer from ${ordinal(answer.before)} to ${ordinal(answer.after)}, so the model got to read it.`
          : `Reranking lifted the passage with the answer from ${ordinal(answer.before)} to ${ordinal(answer.after)}. Only the top five are sent, so the model never saw it.`}
      </p>
      <div className="slope-heads" aria-hidden>
        <span>After search</span>
        <span>After reranking</span>
      </div>
      <div className="slope" role="img" aria-label={`Ranks of 20 passages before and after reranking, for: ${question}`}>
        <ol className="ranks" aria-hidden>
          {Array.from({ length: ROWS }, (_, i) => (
            <li key={i} className={i + 1 === answer.before ? "answer" : ""}>{i + 1}</li>
          ))}
        </ol>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {[...passages]
            .sort((a, b) => Number(a.evidence) - Number(b.evidence))
            .map((p) => (
              <path
                key={p.chunk}
                d={`M0 ${mid(p.before)}C45 ${mid(p.before)} 55 ${mid(p.after)} 100 ${mid(p.after)}`}
                className={p.evidence ? "answer" : p.after <= SENT ? "sent" : ""}
              />
            ))}
        </svg>
        <ol className="landed" aria-hidden>
          {passages.map((p) => (
            <li key={p.chunk} className={p.evidence ? "answer" : p.after <= SENT ? "sent" : ""}>
              <span>{p.after}</span> {p.evidence || p.after <= SENT ? `${p.article}: ${p.section}` : ""}
            </li>
          ))}
        </ol>
        <div className="cut" style={{ top: `${(SENT / ROWS) * 100}%` }} aria-hidden />
      </div>
    </figure>
  );
}

function ordinal(n: number) {
  const teen = n % 100 > 10 && n % 100 < 14;
  return n + (teen ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th"));
}
