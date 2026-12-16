/**
 * Scripted timeline for the illustrative live-interview demonstration.
 *
 * Everything the scene shows is a pure function of elapsed time `t` (ms), so
 * playing, pausing, jumping to a step and the reduced-motion resting state all
 * use the same code path. The people and conversation are staged.
 */

export const QUESTION = 'Tell me about a time you handled a difficult production incident.';
export const ANSWER = 'I started by isolating the impact, then shared the rollback plan with the team.';

export const INTENT_CHIPS = ['Behavioural', 'Incident response', 'Ownership'] as const;

export const EVIDENCE = [
  { source: 'CV', text: 'On-call lead, payments platform' },
  { source: 'STAR story', text: 'Rollback in 14 minutes, post-mortem owned' },
  { source: 'Role notes', text: 'Target role: senior backend engineer' },
] as const;

export const STRUCTURE = [
  { key: 'S', label: 'Situation', hint: 'What broke, and who was affected' },
  { key: 'T', label: 'Task', hint: 'Your responsibility in the response' },
  { key: 'A', label: 'Action', hint: 'The steps you led, in order' },
  { key: 'R', label: 'Result', hint: 'Outcome, and what changed after' },
] as const;

/** Moments on the timeline. */
export const T = {
  captureOn: 700,
  questionStart: 1100,
  questionEnd: 4100,
  intentStart: 4300,
  evidenceStart: 5300,
  guidanceStart: 7000,
  answerStart: 9600,
  answerEnd: 13600,
  rest: 14200,
} as const;

export const END = T.rest;

export type StepId = 'capture' | 'question' | 'context' | 'guidance' | 'answer';

export const STEPS: ReadonlyArray<{
  id: StepId;
  label: string;
  detail: string;
  /** Where the step begins on the timeline. */
  at: number;
  /** A time at which the step has finished drawing; used when jumping to it. */
  settled: number;
}> = [
  { id: 'capture', label: 'You start capture', detail: 'Nothing is captured until you press start', at: 0, settled: 1000 },
  { id: 'question', label: 'Question heard', detail: 'Captions follow the interviewer', at: T.questionStart, settled: T.questionEnd },
  { id: 'context', label: 'Intent and evidence', detail: 'Your confirmed material is matched', at: T.intentStart, settled: 6800 },
  { id: 'guidance', label: 'Guidance appears', detail: 'A labelled suggestion, not a claim', at: T.guidanceStart, settled: 9200 },
  { id: 'answer', label: 'You answer', detail: 'In your own words', at: T.answerStart, settled: T.answerEnd },
];

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

function typed(text: string, t: number, from: number, to: number) {
  const chars = Math.round(clamp01((t - from) / (to - from)) * text.length);
  return text.slice(0, chars);
}

export type Speaker = 'interviewer' | 'candidate' | null;

export type Frame = {
  captureOn: boolean;
  speaker: Speaker;
  question: string;
  answer: string;
  intentCount: number;
  evidenceCount: number;
  guidanceCount: number;
  stepIndex: number;
  resting: boolean;
};

export function frameAt(rawT: number): Frame {
  const t = Math.min(Math.max(rawT, 0), END);
  const speaker: Speaker =
    t >= T.questionStart && t < T.questionEnd + 200
      ? 'interviewer'
      : t >= T.answerStart && t < T.answerEnd + 200
        ? 'candidate'
        : null;
  let stepIndex = 0;
  STEPS.forEach((step, i) => {
    if (t >= step.at) stepIndex = i;
  });
  return {
    captureOn: t >= T.captureOn,
    speaker,
    question: typed(QUESTION, t, T.questionStart, T.questionEnd),
    answer: typed(ANSWER, t, T.answerStart, T.answerEnd),
    intentCount: t < T.intentStart ? 0 : Math.min(INTENT_CHIPS.length, 1 + Math.floor((t - T.intentStart) / 260)),
    evidenceCount: t < T.evidenceStart ? 0 : Math.min(EVIDENCE.length, 1 + Math.floor((t - T.evidenceStart) / 520)),
    guidanceCount: t < T.guidanceStart ? 0 : Math.min(STRUCTURE.length, 1 + Math.floor((t - T.guidanceStart) / 520)),
    stepIndex,
    resting: t >= END,
  };
}

/** Deterministic pseudo-audio level for bar `i` at time `t`. Not real audio. */
export function level(i: number, t: number, active: boolean) {
  if (!active) return 0.07;
  const a = Math.abs(Math.sin(i * 0.83 + t / 95));
  const b = Math.abs(Math.cos(i * 0.37 + t / 170));
  return 0.14 + 0.86 * a * (0.55 + 0.45 * b);
}
