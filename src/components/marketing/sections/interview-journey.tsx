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
 * Dark product moment: a staged live-interview scene that plays once when seen
 * and then rests, complete. No pinning, no scroll hijack, nothing fades away.
 * The `interview-journey` id is the hero's "See it in an interview" anchor.
 */
export function InterviewJourneySection() {
  return (
    <section
      id="interview-journey"
      aria-labelledby="interview-journey-heading"
      className="relative bg-[#070B1C] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(107,79,224,0.2),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1180px] px-5 pb-20 pt-24 min-[700px]:px-12 min-[900px]:pb-28 min-[900px]:pt-32">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A85F5]">
            02 / See the Copilot in context
          </p>
          <h2
            id="interview-journey-heading"
            className="mt-5 text-balance text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.05] tracking-[-0.03em]"
          >
            A live interview, with the Copilot beside you.
          </h2>
          <p className="mx-auto mt-5 max-w-[600px] text-[16px] leading-[1.7] text-[#B8BFDA] min-[700px]:text-[17px]">
            Watch one question move from the call to a labelled, evidence-backed starting point, while the answer
            stays entirely yours.
          </p>
        </div>

        <div className="mt-12 min-[900px]:mt-16">
          <InterviewDemo />
          <p className="mt-4 text-center text-[11px] leading-5 text-[#8B93A8]">
            Product illustration. The people and conversation are staged; this page does not access your camera,
            microphone or meeting.
          </p>
        </div>

        <ul className="mt-16 grid border-t border-white/10 min-[800px]:grid-cols-3">
          {NOTES.map((note) => (
            <li key={note.title} className="border-b border-white/10 py-6 min-[800px]:border-b-0 min-[800px]:pr-8 min-[800px]:pt-7">
              <note.icon aria-hidden="true" className="h-[18px] w-[18px] text-[#9A85F5]" />
              <h3 className="mt-3 text-[16px] font-semibold">{note.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#A9B1CE]">{note.body}</p>
            </li>
          ))}
        </ul>
      </div>
      {/* Intentional hand-off to the light section below. */}
      <div aria-hidden="true" className="h-24 bg-gradient-to-b from-[#070B1C] to-white" />
    </section>
  );
}
