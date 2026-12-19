import { MicOff, PanelRight, ShieldCheck } from 'lucide-react';
import { InterviewDemo } from '@/components/marketing/interview-demo/interview-demo';

const NOTES = [
  {
    icon: MicOff,
    title: 'You start it',
    body: 'Microphone and screen capture stay off until you press start in VEYRA Desktop. This page never listens.',
  },
  {
    icon: PanelRight,
    title: 'Its own window',
    body: 'The Copilot is a compact overlay beside the call. It is never mixed into the meeting.',
  },
  {
    icon: ShieldCheck,
    title: 'Evidence stays honest',
    body: 'Confirmed CV facts are shown apart from AI suggestions, and every suggestion is labelled.',
  },
] as const;

/**
 * Dark product moment: a staged live-interview scene integrated cleanly into
 * the homepage palette (#0B1330 navy stage with subtle architectural hairlines,
 * never a muddy grey shadow wash).
 */
export function InterviewJourneySection() {
  return (
    <section
      id="interview-journey"
      aria-labelledby="interview-journey-heading"
      className="relative overflow-hidden border-t border-[#E6E2F6] bg-[#0B1330] text-white"
    >
      {/* Subtle architectural lighting & halftone field matching VEYRA dark surfaces */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 68% 44% at 50% 0%, rgba(107, 79, 224, 0.22), transparent 72%), radial-gradient(rgba(154, 133, 245, 0.08) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 24px 24px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9A85F5]/45 to-transparent"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-20 min-[700px]:px-12 min-[900px]:pb-24 min-[900px]:pt-28">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6BDFB]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9A85F5]" aria-hidden="true" />
            02 / See the Copilot in context
          </p>
          <h2
            id="interview-journey-heading"
            className="mt-5 text-balance text-[clamp(32px,4.4vw,54px)] font-bold leading-[1.06] tracking-[-0.035em]"
          >
            A live interview, with the Copilot beside you.
          </h2>
          <p className="mx-auto mt-5 max-w-[600px] text-[16px] leading-[1.7] text-[#C3CBE4] min-[700px]:text-[17px]">
            Watch one question move from the call to a labelled, evidence-backed starting point, while the answer
            stays entirely yours.
          </p>
        </div>

        <div className="mt-12 min-[900px]:mt-14">
          <InterviewDemo />
          <p className="mt-4 text-center text-[11px] leading-5 text-[#9AA3BF]">
            Product simulation. The people and conversation are staged; this page does not access your camera,
            microphone or meeting.
          </p>
        </div>

        <ul className="mt-14 grid border-t border-white/10 min-[800px]:grid-cols-3">
          {NOTES.map((note) => (
            <li
              key={note.title}
              className="border-b border-white/10 py-6 min-[800px]:border-b-0 min-[800px]:pr-8 min-[800px]:pt-7"
            >
              <note.icon aria-hidden="true" className="h-[18px] w-[18px] text-[#B9A9FF]" />
              <h3 className="mt-3 text-[16px] font-semibold text-white">{note.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#B7C0DC]">{note.body}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Crisp architectural transition into the light capabilities band (zero muddy grey smear) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-12 w-full bg-[#F7F8FC] sm:h-16"
      >
        <div className="h-6 rounded-b-[28px] border-b border-white/10 bg-[#0B1330] shadow-[0_8px_24px_-12px_rgba(11,19,48,0.28)] sm:h-8 sm:rounded-b-[36px]" />
      </div>
    </section>
  );
}
