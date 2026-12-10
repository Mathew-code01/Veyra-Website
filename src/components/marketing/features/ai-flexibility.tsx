'use client';

import { useRef, useState } from 'react';
import { ArrowRight, Check, Cloud, Cpu, KeyRound, Laptop, LockKeyhole, Server, ShieldCheck, Sparkles } from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const MODES = [
  {
    id: 'cloud',
    label: 'VEYRA Cloud',
    short: 'Hosted',
    icon: Cloud,
    title: 'Hosted by VEYRA',
    body: 'Use an eligible VEYRA-hosted offer when one is available for your account and region. No model installation is required.',
    dataPath: ['Your device', 'VEYRA service', 'Hosted model'],
    points: [
      'Requires an internet connection.',
      'Usage and allowances come from your plan.',
      'Model availability can vary by release.',
    ],
    privacy: 'Your request leaves your device and is processed by the configured VEYRA service.',
    tone: 'indigo',
  },
  {
    id: 'byok',
    label: 'Bring your own key',
    short: 'BYOK',
    icon: KeyRound,
    title: 'Your provider, your key',
    body: 'Connect a supported provider from Desktop and use your own account. The provider’s terms and limits apply.',
    dataPath: ['Your device', 'Provider endpoint', 'Your model'],
    points: [
      'Keys are stored with OS-level protection where supported.',
      'You manage provider limits and billing.',
      'Provider and model support varies.',
    ],
    privacy: 'Requests go to the provider you configure, authenticated with your key — not to a VEYRA model service.',
    tone: 'blue',
  },
  {
    id: 'local',
    label: 'Local / hybrid',
    short: 'On device',
    icon: Cpu,
    title: 'Runs on your machine',
    body: 'Use a compatible local model where your device can run it, with optional configured fallback where the release supports it.',
    dataPath: ['Your device', 'Local runtime', 'Local model'],
    points: [
      'Compatibility depends on hardware and runtime.',
      'Large model downloads may be required.',
      'Offline use depends on installed models.',
    ],
    privacy: 'With a local-only configuration, prompts and responses can stay on your device. Hybrid fallback may change that path.',
    tone: 'green',
  },
] as const;

const TONE: Record<string, { chip: string; node: string; line: string; icon: string }> = {
  indigo: {
    chip: 'border-[#6B4FE0]/25 bg-[#F5F2FF] text-[#5638C4]',
    node: 'border-[#6B4FE0]/30 bg-[#F5F2FF] text-[#5638C4]',
    line: 'bg-[#6B4FE0]/35',
    icon: 'bg-[#6B4FE0] text-white',
  },
  blue: {
    chip: 'border-[#2B6CB0]/25 bg-[#EAF3FB] text-[#1F5A93]',
    node: 'border-[#2B6CB0]/25 bg-[#EAF3FB] text-[#1F5A93]',
    line: 'bg-[#2B6CB0]/35',
    icon: 'bg-[#2B6CB0] text-white',
  },
  green: {
    chip: 'border-[#1F8A5B]/25 bg-[#E6F5EE] text-[#1F8A5B]',
    node: 'border-[#1F8A5B]/25 bg-[#E6F5EE] text-[#1F8A5B]',
    line: 'bg-[#1F8A5B]/35',
    icon: 'bg-[#1F8A5B] text-white',
  },
};

export function AiFlexibilitySection() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mode = MODES[active] ?? MODES[0]!;
  const tone = TONE[mode.tone] ?? TONE.indigo!;

  const select = (index: number) => setActive((index + MODES.length) % MODES.length);

  return (
    <section id="ai" className="scroll-mt-24 border-t border-[#EEF0F6] bg-white py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>06 / AI flexibility</ChapterLabel>
            <h2 className="mt-4 max-w-[720px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              Choose where the intelligence runs.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            VEYRA is designed to support hosted, bring-your-own-key and local configurations where
            the release allows. The data path is part of the choice — not a setting buried in a menu.
          </p>
        </div>

        <div className="mt-9 overflow-hidden rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FC]">
          <div className="grid min-[980px]:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
            <div className="border-b border-[#E4E7F0] p-3 min-[980px]:border-b-0 min-[980px]:border-r min-[980px]:p-4">
              <div role="group" aria-label="Choose an AI configuration" className="space-y-2">
                {MODES.map(({ id, label, short, icon: Icon }, index) => {
                  const selected = index === active;
                  return (
                    <button
                      key={id}
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActive(index)}
                      onKeyDown={(event) => {
                        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                          event.preventDefault();
                          select(index + 1);
                          tabRefs.current[(index + 1) % MODES.length]?.focus();
                        }
                        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                          event.preventDefault();
                          select(index - 1);
                          tabRefs.current[(index - 1 + MODES.length) % MODES.length]?.focus();
                        }
                      }}
                      className={[
                        'relative flex w-full items-center gap-3 rounded-[10px] border px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2',
                        selected
                          ? 'border-[#6B4FE0]/30 bg-white shadow-[0_8px_22px_rgba(15,27,61,0.07)]'
                          : 'border-transparent hover:border-[#E4E7F0] hover:bg-white/60',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'grid h-8 w-8 shrink-0 place-items-center rounded-lg border',
                          selected ? TONE[MODES[index]!.tone]!.icon : 'border-[#E4E7F0] bg-[#F7F8FC] text-[#6B7694]',
                        ].join(' ')}
                      >
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block text-[12px] font-semibold ${selected ? 'text-[#0F1B3D]' : 'text-[#3B4766]'}`}>{label}</span>
                        <span className="mt-0.5 block text-[9px] uppercase tracking-[0.1em] text-[#9AA1B8]">{short}</span>
                      </span>
                      {selected && <span className="h-1.5 w-1.5 rounded-full bg-[#6B4FE0]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-[10px] border border-[#E4E7F0] bg-white px-3.5 py-3">
                <div className="flex items-center gap-2">
                  <LockKeyhole aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                  <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6B7694]">Configuration note</p>
                </div>
                <p className="mt-1 text-[10px] leading-5 text-[#3B4766]">
                  The options available to you are shown in VEYRA Desktop. Availability depends on
                  release, account, provider support and device capability.
                </p>
              </div>
            </div>

            <div className="p-5 min-[700px]:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-semibold ${tone.chip}`}>
                    <Sparkles aria-hidden="true" className="h-3 w-3" />
                    {mode.title}
                  </span>
                  <h3 className="mt-2.5 text-[22px] font-bold tracking-tight text-[#0F1B3D]">{mode.label}</h3>
                  <p className="mt-2 max-w-[520px] text-[12px] leading-6 text-[#3B4766]">{mode.body}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E7F0] bg-white px-2.5 py-1 text-[9px] font-semibold text-[#6B7694]">
                  <ShieldCheck aria-hidden="true" className="h-3 w-3 text-[#1F8A5B]" />
                  Where configured
                </span>
              </div>

              <div className="mt-5 rounded-[12px] border border-[#E4E7F0] bg-white p-3.5">
                <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">Data path</p>
                <div className="mt-3 flex items-center gap-1.5 min-[520px]:gap-2">
                  {mode.dataPath.map((node, index) => (
                    <div key={node} className="flex min-w-0 flex-1 items-center gap-1.5 min-[520px]:gap-2">
                      <div className={`flex min-w-0 flex-1 flex-col items-center rounded-[9px] border px-1.5 py-2 text-center ${index === mode.dataPath.length - 1 ? tone.node : 'border-[#E4E7F0] bg-[#F7F8FC] text-[#3B4766]'}`}>
                        <span className="grid h-6 w-6 place-items-center rounded-md bg-white/70">
                          {index === 0 ? <Laptop aria-hidden="true" className="h-3.5 w-3.5" /> : index === 1 ? <Server aria-hidden="true" className="h-3.5 w-3.5" /> : <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />}
                        </span>
                        <span className="mt-1 block max-w-full truncate text-[8px] font-semibold">{node}</span>
                      </div>
                      {index < mode.dataPath.length - 1 && (
                        <ArrowRight aria-hidden="true" className={`h-3 w-3 shrink-0 ${mode.tone === 'indigo' ? 'text-[#6B4FE0]' : mode.tone === 'blue' ? 'text-[#2B6CB0]' : 'text-[#1F8A5B]'}`} />
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[10px] leading-5 text-[#6B7694]">{mode.privacy}</p>
              </div>

              <div className="mt-4 grid gap-2 min-[600px]:grid-cols-3">
                {mode.points.map((point) => (
                  <div key={point} className="rounded-[9px] border border-[#E4E7F0] bg-white px-2.5 py-2">
                    <Check aria-hidden="true" className={`h-3 w-3 ${mode.tone === 'indigo' ? 'text-[#6B4FE0]' : mode.tone === 'blue' ? 'text-[#2B6CB0]' : 'text-[#1F8A5B]'}`} />
                    <p className="mt-1 text-[9px] leading-4 text-[#3B4766]">{point}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-[9px] border border-[#E4E7F0] bg-[#FBFAFF] px-3 py-2.5">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#6B4FE0]" />
                <p className="text-[9px] leading-4 text-[#6B7694]">
                  VEYRA does not claim every provider or model is available in every version. Check
                  Desktop settings for what your build supports.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 min-[820px]:grid-cols-3">
          {[
            { icon: Cloud, title: 'One account, different paths', body: 'Your plan and account can stay the same while the processing path changes.' },
            { icon: KeyRound, title: 'Keys are not marketing copy', body: 'BYOK only matters if credential storage and provider support are real in your build.' },
            { icon: Cpu, title: 'Local is a capability, not a badge', body: 'Local models depend on hardware, runtime and the model you install.' },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex items-start gap-3 rounded-[12px] border border-[#E4E7F0] bg-[#F7F8FC] px-3.5 py-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white text-[#6B4FE0]">
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-[#0F1B3D]">{title}</p>
                <p className="mt-0.5 text-[10px] leading-4 text-[#6B7694]">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
