import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { LiveSessionStorySection } from '@/components/marketing/sections/live-session-story';

describe('homepage live session story', () => {
  it('exposes keyboard-operable story steps with pressed state', async () => {
    const user = userEvent.setup();
    render(<LiveSessionStorySection />);

    const steps = screen.getAllByRole('button', { pressed: false });
    expect(steps.length).toBeGreaterThanOrEqual(3);

    const contextStep = screen.getByRole('button', { name: /your context, loaded and checked/i });
    expect(contextStep).toHaveAttribute('aria-pressed', 'true');
    expect(contextStep).toHaveAttribute('aria-controls', 'live-session-demo');

    // Keyboard activation changes both the demonstrated view and its accessible label.
    const modeStep = screen.getByRole('button', { name: /you choose how ai runs/i });
    modeStep.focus();
    await user.keyboard(' ');

    await waitFor(() => {
      expect(
        screen.getByRole('region', { name: /live copilot demonstration: ai mode/i }),
      ).toBeInTheDocument();
    });
    expect(modeStep).toHaveAttribute('aria-pressed', 'true');
    expect(contextStep).toHaveAttribute('aria-pressed', 'false');
  });

  it('demonstrates real capabilities without claiming capture or fabricated usage', async () => {
    const user = userEvent.setup();
    render(<LiveSessionStorySection />);

    expect(screen.getByRole('region', { name: /candidate context/i })).toBeInTheDocument();
    expect(screen.getByText('3 STAR stories')).toBeInTheDocument();
    expect(screen.getByText('Role notes')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /capture stays off until you start/i }));

    await waitFor(() => {
      expect(screen.getByRole('region', { name: /capture status/i })).toBeInTheDocument();
    });
    expect(screen.getByText('Microphone')).toBeInTheDocument();
    expect(screen.getByText('From your plan')).toBeInTheDocument();
    expect(
      screen.getByText(/this website never activates a microphone or captures a screen/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /a labelled suggestion, never a claim/i }));

    await waitFor(() => {
      expect(screen.getByRole('region', { name: /labelled guidance/i })).toBeInTheDocument();
    });
    expect(screen.getByText(/ai suggestion · not your experience/i)).toBeInTheDocument();
    expect(screen.getByText(/your confirmed experience/i)).toBeInTheDocument();
  });
});
