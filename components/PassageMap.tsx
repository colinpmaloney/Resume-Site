"use client";

import { useState } from "react";
import { places, points, questions, SENT } from "@/data/rag";

export default function PassageMap() {
  const [index, setIndex] = useState(0);
  const { question, passages, reply } = questions[index];
  const sent = passages.filter((p) => p.after <= SENT);

  // One name per article that was read, at its best-ranked passage.
  const names = sent.filter((p, i) => sent.findIndex((q) => q.article === p.article) === i);
  const near = (x: number, y: number) =>
    names.some((p) => {
      const [px, py] = points[p.chunk];
      return Math.abs(px - x) < 0.24 && Math.abs(py - y) < 0.09;
    });

  // Two labels that would collide sit above and below their dots instead.
  const [a, b] = names.map((p) => points[p.chunk]);
  const second = b && Math.abs(a[0] - b[0]) < 0.3 && Math.abs(a[1] - b[1]) < 0.12 ? "below" : "";

  return (
    <figure className="map">
      <div className="map-field" role="img" aria-label={`Map of 650 passages. For this question the model reads five, from ${names.map((p) => p.article).join(" and ")}.`}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {points.map(([x, y], i) => (
            <line key={i} x1={x * 100} y1={y * 100} x2={x * 100} y2={y * 100} className="dot" />
          ))}
          {sent.map(({ chunk }) => {
            const [x, y] = points[chunk];
            return <line key={`${index}-${chunk}`} x1={x * 100} y1={y * 100} x2={x * 100} y2={y * 100} className="dot lit" />;
          })}
        </svg>
        {places.filter((p) => !near(p.x, p.y)).map((p) => (
          <span key={p.name} className="place" style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}>
            {p.name}
          </span>
        ))}
        {names.slice(0, 2).map((p, i) => {
          const [x, y] = points[p.chunk];
          return (
            <span key={p.article} className={`place read ${x > 0.7 ? "to-left" : ""} ${i ? second : ""}`} style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>
              {p.article}
            </span>
          );
        })}
      </div>
      <figcaption>
        <p>
          Every dot is a passage from my RAG project. Ask it something, and the pink dots are the five it reads before it answers.
        </p>
        <div className="chips" role="group" aria-label="Questions">
          {questions.map((q, i) => (
            <button key={q.id} aria-pressed={i === index} onClick={() => setIndex(i)}>
              {q.question}
            </button>
          ))}
        </div>
        <p className="reply" aria-live="polite">
          <b>{questions[index].correct ? "It said:" : "It got this one wrong:"}</b> {reply}
        </p>
      </figcaption>
    </figure>
  );
}
