import type { ReactNode } from 'react';
import { Check, ChevronDown, EyeOff, Mic, MicOff, Monitor, Pause, Sparkles, Square, Volume2, VolumeX, X } from 'lucide-react';
import { VeyraLogo } from '@/components/marketing/logo';
import { StatusChip } from './chrome';

export type OverlayState = 'idle' | 'listening' | 'thinking' | 'answer' | 'paused';

/**
 * A faithful, hand-built representation of the VEYRA Live Copilot overlay.
 * It mirrors the captured product screens without pretending to be a live
 * session: every instance is labelled as illustrative and never requests
 * microphone, screen or audio permission.
 */
export function CopilotOverlay({
  state = 'idle',
  compact = false,
  micOn = false,
  screenOn = false,
  voiceOn = true,
  mode = 'Behavioural',
  className = '',
}: {
  state?: OverlayState;
  compact?: boolean;
  micOn?: boolean;
  screenOn?: boolean;
  voiceOn?: boolean;
  mode?: string;
  className?: string;
}) {
  const active = state === 'listening' || state === 'thinking' || state === 'answer';

  return (
    <div
      role="img"
      aria-label={`Illustrative VEYRA Live Copilot overlay in the ${state} state. No microphone, screen or audio capture is active on this website.`}
      className={[
        'w-full overflow-hidden rounded-[16px] border border-[#E4E7F0] bg-white text-[#0F1B3D] shadow-[0_24px_60px_rgba(15,27,61,0.22)]',
        compact ? 'max-w-[340px]' : 'max-w-[420px]',
        className,
      ].join(' ')}
    >
      <div className="flex items-center gap-2 border-b border-[#EEF0F6] px-3 py-2.5">
        <VeyraLogo size="sm" className="h-5 w-5 shrink-0" />
        <div className="min-w-0 leading-none">
          <p className="text-[11px] font-bold tracking-tight">VEYRA</p>
          <p className="mt-0.5 text-[9px] text-[#6B7694]">
            Live Copilot · {state === 'paused' ? 'paused' : active ? 'active' : 'ready'}
          </p>
        </div>
        <span className="flex-1" />
        <StatusChip tone={micOn ? 'active' : 'neutral'}>
          {micOn ? <Mic aria-hidden="true" className="h-2.5 w-2.5" /> : <MicOff aria-hidden="true" className="h-2.5 w-2.5" />}
          Mic {micOn ? 'on' : 'off'}
        </StatusChip>
        {!compact && (
          <StatusChip tone={screenOn ? 'active' : 'neutral'}>
            <Monitor aria-hidden="true" className="h-2.5 w-2.5" />
            Screen {screenOn ? 'on' : 'off'}
          </StatusChip>
        )}
        <span aria-hidden="true" className="hidden h-6 w-6 place-items-center rounded-full border border-[#E4E7F0] text-[#6B7694] min-[380px]:grid">
          <X className="h-3 w-3" />
        </span>
      </div>

      <div className="bg-[#FBFAFF] p-3">
        {state === 'idle' && (
          <div className="space-y-2.5">
            <div className="flex items-start gap-2.5 rounded-[10px] border border-[#D6CBFF] bg-[#F5F2FF] px-3 py-2.5">
              <Sparkles aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B4FE0]" />
              <div>
                <p className="text-[11px] font-semibold text-[#0F1B3D]">Type a question when you need help</p>
                <p className="mt-0.5 text-[10px] leading-4 text-[#6B7694]">
                  Microphone and screen capture are off. Ask manually, or start a supported session when you are ready.
                </p>
              </div>
            </div>
            <div className="rounded-[10px] border border-[#E4E7F0] bg-white px-3 py-2.5">
              <p className="text-[11px] text-[#9AA1B8]">Type or paste an interview question…</p>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#6B7694]">
                Overlay settings <ChevronDown aria-hidden="true" className="h-3 w-3" />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFEBFF] px-3 py-1.5 text-[10px] font-semibold text-[#5638C4]">
                <Sparkles aria-hidden="true" className="h-3 w-3" /> Ask VEYRA
              </span>
            </div>
          </div>
        )}

        {state === 'listening' && (
          <div className="space-y-2.5">
            <div className="rounded-[10px] border border-[#E4E7F0] bg-white p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6B7694]">Listening</p>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#1F8A5B]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#1F8A5B]" aria-hidden="true" />
                  Mic on
                </span>
              </div>
              <div aria-hidden="true" className="mt-2.5 flex h-8 items-end gap-1">
                {[10, 20, 28, 14, 24, 32, 18, 26, 12, 22, 30, 16, 25, 19, 29, 13].map((height, index) => (
                  <span
                    key={index}
                    className="w-1 rounded-full bg-[#6B4FE0]/80"
                    style={{ height }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-[10px] border border-[#E4E7F0] bg-white p-3">
              <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">Live transcript</p>
              <p className="mt-1.5 text-[11px] leading-5 text-[#3B4766]">
                “…so when the release slipped, I brought the teams together and we agreed on a single rollback plan.”
              </p>
            </div>
            <p className="text-[9px] leading-4 text-[#9AA1B8]">Example transcript · no audio is recorded by this page.</p>
          </div>
        )}

        {state === 'thinking' && (
          <div className="space-y-2.5">
            <div className="rounded-[10px] border border-[#D6CBFF] bg-[#F5F2FF] px-3 py-2.5">
              <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#5638C4]">Question detected</p>
              <p className="mt-1 text-[11px] font-semibold leading-5">
                Tell me about a time you resolved a conflict within a team.
              </p>
            </div>
            <div className="rounded-[10px] border border-[#E4E7F0] bg-white p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#5638C4]">
                <Sparkles aria-hidden="true" className="h-3 w-3" /> Preparing a grounded suggestion
              </div>
              <div aria-hidden="true" className="mt-2.5 space-y-2">
                <span className="block h-2 w-full animate-pulse rounded-full bg-[#EEF0F6]" />
                <span className="block h-2 w-5/6 animate-pulse rounded-full bg-[#EEF0F6]" />
                <span className="block h-2 w-2/3 animate-pulse rounded-full bg-[#EEF0F6]" />
              </div>
              <p className="mt-2.5 text-[9px] text-[#9AA1B8]">Matching confirmed CV and STAR context…</p>
            </div>
          </div>
        )}

        {state === 'answer' && (
          <div className="space-y-2.5">
            <div className="rounded-[10px] border border-[#E4E7F0] bg-white px-3 py-2.5">
              <p className="text-[9px] font-medium text-[#6B7694]">Interviewer question</p>
              <p className="mt-0.5 text-[11px] font-medium leading-5 text-[#0F1B3D]">
                “Tell me about a time you resolved a conflict within a team.”
              </p>
            </div>
            <div className="rounded-[10px] border border-[#D6CBFF] bg-[#F5F2FF] p-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#5638C4]">
                  <Sparkles aria-hidden="true" className="h-3 w-3" /> AI suggestion
                </span>
                <span className="rounded-full border border-[#6B4FE0]/20 bg-white/70 px-2 py-0.5 text-[8px] font-semibold text-[#5638C4]">
                  Not your experience
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-5 text-[#0F1B3D]">
                Frame the disagreement, the signal you used to compare options, your specific action, and the result you can verify.
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[8px] font-medium text-[#3B4766]">
                  <Check aria-hidden="true" className="h-2.5 w-2.5 text-[#1F8A5B]" /> CV · Project Atlas
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[8px] font-medium text-[#3B4766]">
                  <Check aria-hidden="true" className="h-2.5 w-2.5 text-[#1F8A5B]" /> STAR · Release conflict
                </span>
              </div>
            </div>
            <p className="text-[9px] leading-4 text-[#9AA1B8]">Example content · not candidate data.</p>
          </div>
        )}

        {state === 'paused' && (
          <div className="space-y-2.5">
            <div className="flex items-start gap-2.5 rounded-[10px] border border-[#B45309]/25 bg-[#FDF3E3] px-3 py-2.5">
              <Pause aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A5B00]" />
              <div>
                <p className="text-[11px] font-semibold text-[#7A4A00]">Session paused</p>
                <p className="mt-0.5 text-[10px] leading-4 text-[#9A5B00]">
                  Capture and response generation are stopped. Resume only when you are ready.
                </p>
              </div>
            </div>
            <div className="rounded-[10px] border border-[#E4E7F0] bg-white p-3">
              <p className="text-[10px] font-medium text-[#6B7694]">Last suggestion</p>
              <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-[#3B4766]">
                Frame the disagreement, the signal you used to compare options, your specific action, and the result you can verify.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 border-t border-[#EEF0F6] px-3 py-2.5">
        <span className="inline-flex items-center gap-1 rounded-full border border-[#E4E7F0] bg-[#F7F8FC] px-2 py-1 text-[9px] font-semibold text-[#3B4766]">
          {mode}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#E4E7F0] bg-white px-2 py-1 text-[9px] font-medium text-[#6B7694]">
          {voiceOn ? <Volume2 aria-hidden="true" className="h-2.5 w-2.5" /> : <VolumeX aria-hidden="true" className="h-2.5 w-2.5" />}
          Voice {voiceOn ? 'on' : 'off'}
        </span>
        <span className="flex-1" />
        <span className="grid h-6 w-6 place-items-center rounded-full border border-[#E4E7F0] bg-white text-[#6B7694]" aria-hidden="true">
          <EyeOff className="h-3 w-3" />
        </span>
        <span className="grid h-6 w-6 place-items-center rounded-full border border-[#E4E7F0] bg-white text-[#6B7694]" aria-hidden="true">
          <Pause className="h-3 w-3" />
        </span>
        <span className="grid h-6 w-6 place-items-center rounded-full border border-[#E4E7F0] bg-white text-[#C23B3B]" aria-hidden="true">
          <Square className="h-2.5 w-2.5 fill-current" />
        </span>
      </div>
    </div>
  );
}

/**
 * Compact chip that mirrors the real overlay's capture rail. Used beside
 * desktop stages where a full overlay would crowd the composition.
 */
export function CaptureRail({
  micOn = false,
  screenOn = false,
  paused = false,
  children,
}: {
  micOn?: boolean;
  screenOn?: boolean;
  paused?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/70 bg-white/95 px-2.5 py-1.5 shadow-[0_8px_22px_rgba(15,27,61,0.16)] backdrop-blur">
      <VeyraLogo size="sm" className="h-4 w-4" />
      <span className="text-[10px] font-bold text-[#0F1B3D]">VEYRA</span>
      <StatusChip tone={paused ? 'paused' : micOn ? 'active' : 'neutral'}>
        {paused ? 'Paused' : micOn ? 'Mic on' : 'Mic off'}
      </StatusChip>
      <StatusChip tone={screenOn ? 'active' : 'neutral'}>Screen {screenOn ? 'on' : 'off'}</StatusChip>
      {children}
    </div>
  );
}
