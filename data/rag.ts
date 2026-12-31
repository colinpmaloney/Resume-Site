import raw from "./rag.json";

export type Passage = {
  chunk: number;
  /** Rank after the two searches are combined, then after reranking. 1 is best. */
  before: number;
  after: number;
  article: string;
  section: string;
  evidence: boolean;
};

export type Question = {
  id: number;
  question: string;
  answerable: boolean;
  correct: boolean;
  reply: string;
  reference: string;
  passages: Passage[];
};

export const questions: Question[] = raw.questions;

/** How many passages the model gets to read. */
export const SENT = 5;
