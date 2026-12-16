import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { InterviewJourneySection } from '@/components/marketing/sections/interview-journey';
import { InterviewDemo } from '@/components/marketing/interview-demo/interview-demo';
import {
  ANSWER,
  END,
  EVIDENCE,
  QUESTION,
  STEPS,
  STRUCTURE,
  T,
  frameAt,
  level,
} from '@/components/marketing/interview-demo/script';

beforeAll(() => {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
});

describe('interview demo script', () => {
  it('starts empty, with capture off and nobody speaking', () => {
    const f = frameAt(0);
    expect(f.captureOn).toBe(false);
    expect(f.speaker).toBeNull();
    expect(f.question).toBe('');
    expect(f.evidenceCount + f.guidanceCount + f.intentCount).toBe(0);
  });

  it('follows a believable order: capture, question, evidence, guidance, answer', () => {
    expect(frameAt(T.captureOn + 10).captureOn).toBe(true);
    expect(frameAt(2500).speaker).toBe('interviewer');
    expect(frameAt(2500).question.length).toBeGreaterThan(0);
    expect(frameAt(2500).question.length).toBeLessThan(QUESTION.length);
    expect(frameAt(T.questionEnd + 100).question).toBe(QUESTION);
    expect(frameAt(T.evidenceStart + 100).evidenceCount).toBe(1);
    expect(frameAt(T.guidanceStart + 100).guidanceCount).toBe(1);
    // The answer only begins after the guidance is on screen.
    expect(frameAt(T.answerStart - 1).answer).toBe('');
    expect(frameAt(T.answerStart + 1500).speaker).toBe('candidate');
  });

  it('ends in a complete, quiet resting state', () => {
    const f = frameAt(END);
    expect(f.resting).toBe(true);
    expect(f.speaker).toBeNull();
    expect(f.question).toBe(QUESTION);
    expect(f.answer).toBe(ANSWER);
    expect(f.evidenceCount).toBe(EVIDENCE.length);
    expect(f.guidanceCount).toBe(STRUCTURE.length);
    // Clamped: time beyond the end never changes the picture.
    expect(frameAt(END + 99999)).toEqual(f);
  });

  it('is a pure function of time and every step is reachable', () => {
    expect(frameAt(7777)).toEqual(frameAt(7777));
    STEPS.forEach((step, i) => expect(frameAt(step.settled).stepIndex).toBeGreaterThanOrEqual(i));
    STEPS.forEach((step, i) => {
      const next = STEPS[i + 1];
      if (next) expect(step.at).toBeLessThan(next.at);
    });
  });

  it('keeps the audio level in range and quiet when nobody speaks', () => {
    for (let i = 0; i < 56; i++) {
      const v = level(i, 1234, true);
      expect(v).toBeGreaterThan(0);
      expect(v).toBeLessThanOrEqual(1);
    }
    expect(level(3, 500, false)).toBeLessThan(0.1);
  });
});

describe('interview demo component', () => {
  it('lets a visitor jump to any step and shows what that step has produced', () => {
    render(<InterviewDemo />);
    const group = screen.getByRole('group', { name: /illustrative live interview demonstration/i });
    const steps = within(screen.getByRole('list', { name: /demonstration steps/i })).getAllByRole('button');
    expect(steps).toHaveLength(STEPS.length);

    const lastStep = steps[steps.length - 1];
    if (!lastStep) throw new Error('missing step button');
    act(() => {
      fireEvent.click(lastStep);
    });
    expect(group).toHaveTextContent(ANSWER);
    expect(lastStep.closest('li')).toHaveAttribute('aria-current', 'step');
    for (const item of EVIDENCE) expect(group).toHaveTextContent(item.text);
    expect(screen.getByText(/ai suggestion · labelled/i)).toBeInTheDocument();
  });

  it('exposes a plain-language summary and labels the scene as illustrative', () => {
    render(<InterviewDemo />);
    expect(screen.getByText(/illustrative scene\. an interviewer asks/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/illustrated interviewer/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/illustrated candidate/i)).toBeInTheDocument();
  });
});

describe('dark interview section', () => {
  it('keeps the hero anchor, has a visible heading and no remote stock photos', () => {
    const { container } = render(<InterviewJourneySection />);
    expect(container.querySelector('#interview-journey')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: /live interview, with the copilot beside you/i })).toBeInTheDocument();
    expect(container.querySelectorAll('img[src^="http"]')).toHaveLength(0);
    const source = readFileSync('src/components/marketing/sections/interview-journey.tsx', 'utf8');
    expect(source).not.toMatch(/unsplash|pin:|ScrollTrigger/);
  });
});
