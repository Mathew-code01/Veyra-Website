import {
  Check,
  Eye,
  EyeOff,
  Mic,
  Monitor,
  Pause,
  ShieldCheck,
  Square,
  Trash2,
} from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const LEDGER = [
  {
    moment: 'Before the session',
    window: 'Preparation',
    shows: 'The documents attached, the AI configuration and the mode you selected.',
    control: ['Remove context you do not want used', 'Change mode or provider', 'Leave capture off entirely'],
    icon: ShieldCheck,
  },
  {
    moment: 'When you start',
    window: 'First second',
    shows: 'The microphone and screen state, before anything is captured.',
    control: ['Start with capture off', 'Choose a single window or display', 'Cancel without starting'],
    icon: Mic,
  },
  {
    moment: 'During the session',
    window: 'Live',
    shows: 'The live transcript, the current capture state and each labelled suggestion.',
    control: ['Pause and resume', 'Hide the overlay from the screen', 'Stop capture immediately'],
    icon: Eye,
  },
  {
    moment: 'After you stop',
    window: 'Wrap-up',
    shows: 'That capture has stopped, and what remains available for review.',
    control: ['Review the session where supported', 'Remove stored context', 'Close the overlay completely'],
    icon: Square,
  },
] as const;

const NEVER = [
  { icon: EyeOff, label: 'Capture silently', body: 'Capture is a visible state you start and can stop.' },
  { icon: Mic, label: 'Join the call', body: 'VEYRA is an overlay, not a participant in the meeting.' },
  { icon: Monitor, label: 'Bypass an assessment', body: 'It does not claim to evade proctoring or detection.' },
  { icon: Trash2, label: 'Keep what you delete', body: 'Context you remove should not be used in later sessions.' },
] as const;

export function ControlLedger() {
  return (
    <section id="control" className="scroll-mt-24 border-t border-[#EEF0F6] bg-[#F7F8FC] py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>06 / Your control, end to end</ChapterLabel>
            <h2 className="mt-4 max-w-[760px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              A ledger for every moment you are in charge.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            Control is not one switch at the start. It is a set of decisions you can revisit before,
            during and after the conversation.
          </p>
        </div>

        <div className="mt-9 overflow-hidden rounded-[16px] border border-[#E4E7F0] bg-white shadow-[0_18px_50px_rgba(15,27,61,0.06)]">
          <div className="hidden grid-cols-[1.1fr_1.4fr_1.4fr] gap-4 border-b border-[#E4E7F0] bg-[#FBFAFF] px-5 py-3 min-[900px]:grid">
            <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#9AA1B8]">Moment</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#9AA1B8]">What VEYRA shows</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#9AA1B8]">What you control</span>
          </div>

          {LEDGER.map(({ moment, window, shows, control, icon: Icon }, index) => (
            <div
              key={moment}
              className={[
                'grid gap-3 px-5 py-5 min-[900px]:grid-cols-[1.1fr_1.4fr_1.4fr] min-[900px]:gap-4 min-[900px]:items-start',
                index > 0 ? 'border-t border-[#E4E7F0]' : '',
              ].join(' ')}
            >
              <div className="flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#F5F2FF] text-[#6B4FE0]">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-[#0F1B3D]">{moment}</p>
                  <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9AA1B8]">
                    {window}
                  </p>
                </div>
              </div>

              <div className="pl-11 min-[900px]:pl-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9AA1B8] min-[900px]:hidden">
                  What VEYRA shows
                </p>
                <p className="mt-1 text-[12px] leading-6 text-[#3B4766] min-[900px]:mt-0">{shows}</p>
              </div>

              <div className="pl-11 min-[900px]:pl-0">
                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9AA1B8] min-[900px]:hidden">
                  What you control
                </p>
                <ul className="space-y-1.5">
                  {control.map((item) => (
                    <li key={item} className="flex items-start gap-1.5 text-[11px] leading-5 text-[#3B4766]">
                      <Check aria-hidden="true" className="mt-1 h-2.5 w-2.5 shrink-0 text-[#1F8A5B]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="flex flex-col gap-2 border-t border-[#E4E7F0] bg-[#FBFAFF] px-5 py-3.5 min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between">
            <div className="flex items-start gap-2.5">
              <Pause aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B4FE0]" />
              <p className="text-[10px] leading-4 text-[#6B7694]">
                Pause, hide and stop are shown together in the overlay so you never have to hunt for them.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[9px] font-semibold text-[#5638C4]">
              <ShieldCheck aria-hidden="true" className="h-3 w-3" /> Permission-based
            </span>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9AA1B8]">
            What VEYRA does not do
          </p>
          <div className="mt-3 grid gap-2 min-[760px]:grid-cols-2 min-[1100px]:grid-cols-4">
            {NEVER.map(({ icon: Icon, label, body }) => (
              <div key={label} className="rounded-[12px] border border-[#E4E7F0] bg-white p-3.5">
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-[#FDF3E3] text-[#9A5B00]">
                    <Icon aria-hidden="true" className="h-3 w-3" />
                  </span>
                  <p className="text-[11px] font-semibold text-[#0F1B3D]">{label}</p>
                </div>
                <p className="mt-1.5 text-[10px] leading-5 text-[#6B7694]">{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-[12px] border border-[#E4E7F0] bg-white px-4 py-3">
          <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4FE0]" />
          <p className="text-[11px] leading-5 text-[#3B4766]">
            Exact storage, retention and session-review behaviour depends on your Desktop release and
            account configuration. The app is the source of truth for what is available to you.
          </p>
        </div>
      </div>
    </section>
  );
}
