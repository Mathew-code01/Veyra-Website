'use client';

import { useState } from 'react';
import { Eye, EyeOff, Mic, MicOff, Monitor, MonitorOff, Pause, Play, ShieldCheck, Volume2, VolumeX } from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

type ControlKey = 'mic' | 'screen' | 'voice';

const CONTROLS: { key: ControlKey; label: string; description: string; onIcon: typeof Mic; offIcon: typeof MicOff }[] = [
  {
    key: 'mic',
    label: 'Microphone',
    description: 'Speech input for a supported session. Off until you enable it.',
    onIcon: Mic,
    offIcon: MicOff,
  },
  {
    key: 'screen',
    label: 'Screen capture',
    description: 'A window or display you explicitly choose. Off until you enable it.',
    onIcon: Monitor,
    offIcon: MonitorOff,
  },
  {
    key: 'voice',
    label: 'Voice output',
    description: 'Read a drafted answer aloud. Optional; the text stays available.',
    onIcon: Volume2,
    offIcon: VolumeX,
  },
];

function Switch({ on, label, onToggle }: { on: boolean; label: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={`${label} illustration toggle`}
      onClick={onToggle}
      className={[
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A3D]',
        on ? 'border-[#1F8A5B]/40 bg-[#1F8A5B]' : 'border-white/15 bg-white/10',
      ].join(' ')}
    >
      <span
        className={[
          'inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform',
          on ? 'translate-x-[22px]' : 'translate-x-[3px]',
        ].join(' ')}
        aria-hidden="true"
      />
    </button>
  );
}

export function PrivacyControlSection() {
  const [state, setState] = useState<Record<ControlKey, boolean>>({ mic: false, screen: false, voice: false });
  const [paused, setPaused] = useState(false);
  const activeCapture = (state.mic || state.screen) && !paused;
  const activeCount = [state.mic, state.screen, state.voice].filter(Boolean).length;

  const toggle = (key: ControlKey) => setState((current) => ({ ...current, [key]: !current[key] }));

  const summary = paused
    ? 'Session paused'
    : activeCapture
      ? 'Session active'
      : activeCount > 0
        ? 'Ready — capture still off'
        : 'Idle — nothing captured';

  return (
    <section id="control" className="relative scroll-mt-24 overflow-hidden bg-[#0B1330] py-16 text-white min-[900px]:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(185,169,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(185,169,255,0.07) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 30% 35%, #000 5%, transparent 80%)',
            maskImage: 'radial-gradient(ellipse 75% 65% at 30% 35%, #000 5%, transparent 80%)',
          }}
        />
        <div className="absolute left-[-180px] top-1/3 h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(31,138,91,0.14),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-10 min-[980px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] min-[980px]:items-center min-[980px]:gap-14">
          <div>
            <ChapterLabel light>07 / Privacy & control</ChapterLabel>
            <h2 className="mt-4 max-w-[560px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-white min-[700px]:text-[44px]">
              Nothing runs unless you can see it.
            </h2>
            <p className="mt-4 max-w-[500px] text-[15px] leading-[1.7] text-slate-300">
              Capture is a state, not a surprise. VEYRA Desktop is designed to show when the
              microphone, screen or voice output is active — and to let you pause or stop from the
              same place.
            </p>

            <div className="mt-7 space-y-3">
              {[
                { icon: Eye, title: 'Visible state', body: 'The overlay keeps the current capture and session state in view.' },
                { icon: ShieldCheck, title: 'Permission-based', body: 'Screen and microphone access depend on the permissions you grant.' },
                { icon: EyeOff, title: 'No hidden capture', body: 'VEYRA does not claim to capture, record or bypass anything silently.' },
              ].map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md border border-white/10 bg-white/5 text-[#B9A9FF]">
                    <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold text-white">{title}</p>
                    <p className="mt-0.5 text-[11px] leading-5 text-slate-400">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#111A3D] shadow-[0_30px_80px_rgba(0,0,0,0.28)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 min-[700px]:px-5">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400">
                  Session controls · illustration
                </span>
              </div>
              <span
                className={[
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-semibold',
                  paused
                    ? 'border-[#B45309]/30 bg-[#B45309]/10 text-[#F5C26B]'
                    : activeCapture
                      ? 'border-[#1F8A5B]/30 bg-[#1F8A5B]/10 text-[#7EE2B8]'
                      : 'border-white/10 bg-white/5 text-slate-300',
                ].join(' ')}
              >
                <span
                  className={[
                    'h-1.5 w-1.5 rounded-full',
                    paused ? 'bg-[#F5C26B]' : activeCapture ? 'animate-pulse bg-[#7EE2B8]' : 'bg-slate-500',
                  ].join(' ')}
                  aria-hidden="true"
                />
                {summary}
              </span>
            </div>

            <div className="p-4 min-[700px]:p-5">
              <div className="rounded-[12px] border border-white/10 bg-[#0B1330]/70 p-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className={`grid h-7 w-7 place-items-center rounded-full ${activeCapture ? 'bg-[#1F8A5B]/20 text-[#7EE2B8]' : 'bg-white/5 text-slate-400'}`}>
                      {activeCapture ? <Mic aria-hidden="true" className="h-3.5 w-3.5" /> : <MicOff aria-hidden="true" className="h-3.5 w-3.5" />}
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold text-white">Capture indicator</p>
                      <p className="mt-0.5 text-[9px] text-slate-500">
                        {paused ? 'Paused by you' : activeCapture ? 'Visible while a session is active' : 'Off — no capture is running'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPaused((value) => !value)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-white/15 bg-white/5 px-2.5 text-[10px] font-semibold text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A9FF]"
                  >
                    {paused ? <Play aria-hidden="true" className="h-3 w-3" /> : <Pause aria-hidden="true" className="h-3 w-3" />}
                    {paused ? 'Resume' : 'Pause'}
                  </button>
                </div>
                <div aria-hidden="true" className="mt-3 flex h-7 items-end gap-1 opacity-80">
                  {[8, 14, 20, 10, 24, 16, 28, 12, 18, 22, 9, 15, 25, 13, 19, 11].map((height, index) => (
                    <span
                      key={index}
                      className={`w-1 rounded-full ${activeCapture ? 'bg-[#7EE2B8]/80' : 'bg-white/15'}`}
                      style={{ height }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-3 space-y-2">
                {CONTROLS.map(({ key, label, description, onIcon: OnIcon, offIcon: OffIcon }) => {
                  const on = state[key];
                  return (
                    <div key={key} className="flex items-center gap-3 rounded-[10px] border border-white/10 bg-white/[0.03] px-3 py-2.5">
                      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-md ${on ? 'bg-[#1F8A5B]/15 text-[#7EE2B8]' : 'bg-white/5 text-slate-400'}`}>
                        {on ? <OnIcon aria-hidden="true" className="h-3.5 w-3.5" /> : <OffIcon aria-hidden="true" className="h-3.5 w-3.5" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold text-white">{label}</p>
                        <p className="mt-0.5 text-[9px] leading-4 text-slate-500">{description}</p>
                      </div>
                      <Switch on={on} label={label} onToggle={() => toggle(key)} />
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-start gap-2 rounded-[9px] border border-white/10 bg-white/[0.03] px-3 py-2.5">
                <ShieldCheck aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B9A9FF]" />
                <p className="text-[9px] leading-4 text-slate-400">
                  Interactive illustration only. This website cannot access your microphone, screen or
                  audio, and no setting here changes your Desktop configuration.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-white/[0.03] px-4 py-3 min-[700px]:px-5">
              <p className="text-[9px] text-slate-500">
                Capture methods vary by operating system, release and granted permissions.
              </p>
              <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-slate-400">
                <ShieldCheck aria-hidden="true" className="h-3 w-3" /> No hidden capture
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
