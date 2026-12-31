// Pulls the few RAG results this site shows out of a checkout of the RAG repo.
// Usage: node scripts/export-rag.mjs ../RAG
import { readFileSync, writeFileSync } from "node:fs";

const web = `${process.argv[2]}/web`;
const read = (path) => JSON.parse(readFileSync(`${web}/${path}`, "utf8"));
const short = (title) => title.split(" (")[0];

const QUESTIONS = [38, 56, 16, 3];

const corpus = read("data/corpus.json");
const questions = read("data/questions.json");
const median = (list) => [...list].sort((a, b) => a - b)[list.length >> 1];

const places = corpus.articles
  .map((name, i) => {
    const own = corpus.points.filter((p) => p[2] === i);
    return {
      name: short(name),
      size: own.length,
      x: median(own.map((p) => p[0])),
      y: median(own.map((p) => p[1])),
    };
  })
  .sort((a, b) => b.size - a.size)
  // Biggest articles keep their label; a smaller one that would overlap loses it.
  .filter((p, i, all) =>
    all.slice(0, i).every((q) => Math.abs(p.x - q.x) > 0.32 || Math.abs(p.y - q.y) > 0.06),
  );

const data = {
  articles: corpus.articles.map(short),
  points: corpus.points.map(([x, y, a]) => [+x.toFixed(3), +y.toFixed(3), a]),
  places: places.map(({ name, x, y }) => ({ name, x, y })),
  questions: QUESTIONS.map((id) => {
    const { question, hit, correct } = questions.find((q) => q.id === id);
    const trace = read(`public/traces/${id}.json`);
    return {
      id,
      question,
      answerable: hit !== null,
      correct: correct["nova-micro"],
      reply: trace.replies["nova-micro"],
      reference: trace.reference,
      passages: trace.candidates
        .map((c) => ({
          chunk: c.chunk,
          before: c.fused,
          after: c.rerank[0],
          article: short(c.article),
          section: c.section.split(" > ").at(-1),
          evidence: c.quotes.length > 0,
        }))
        .sort((a, b) => a.after - b.after),
    };
  }),
};

writeFileSync(new URL("../data/rag.json", import.meta.url), JSON.stringify(data));
console.log(`${data.points.length} passages, ${data.questions.length} questions, ${places.length} labels`);
