// Pulls the few RAG results this site shows out of a checkout of the RAG repo.
// Usage: node scripts/export-rag.mjs ../RAG
import { readFileSync, writeFileSync } from "node:fs";

const web = `${process.argv[2]}/web`;
const read = (path) => JSON.parse(readFileSync(`${web}/${path}`, "utf8"));
const short = (title) => title.split(" (")[0];

const QUESTIONS = [38, 56, 16];

const questions = read("data/questions.json");
const data = {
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
console.log(`${data.questions.length} questions`);
