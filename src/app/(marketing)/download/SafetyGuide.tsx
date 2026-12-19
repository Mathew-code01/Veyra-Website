'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck, Check, Copy, Fingerprint, Info, Plus, ShieldCheck, Terminal } from 'lucide-react';
import { PulseRing, SpotlightCard } from './download-motion';

/* ================================================================== */
/*  Safety guide: explains the "unknown publisher" screens in plain    */
/*  language and walks people through them with a small animation.    */
/* ================================================================== */

type OsId = 'windows' | 'macos';

const walkthroughs: Record<OsId, { label: string; icon: string; steps: Array<{ title: string; text: string }> }> = {
  windows: {
    label: 'Windows',
    icon: '/brand/platforms/windows.svg',
    steps: [
      {
        title: 'Open the file you downloaded',
        text: 'Windows may show a blue screen that says “Windows protected your PC”. It appears because Windows does not recognise the publisher yet. First confirm the file came from this page and that its fingerprint under “Check this file” matches.',
      },
      { title: 'Click “More info”', text: 'It is the small link just under the message.' },
      { title: 'Click “Run anyway”', text: 'A new button appears at the bottom. Click it and VEYRA starts setting up.' },
    ],
  },
  macos: {
    label: 'Mac',
    icon: '/brand/platforms/apple.svg',
    steps: [
      {
        title: 'Try to open VEYRA',
        text: 'Your Mac may say it cannot verify VEYRA. First confirm the file came from this page and that its fingerprint under “Check this file” matches. Then click “Done”. Please do not choose “Move to Bin”.',
      },
      { title: 'Open Privacy & Security', text: 'Open System Settings, choose Privacy & Security, then scroll down to the Security section.' },
      { title: 'Click “Open Anyway”', text: 'Enter your Mac password and choose Open. You only need to do this once.' },
    ],
  },
};

function WindowsStage({ step }: { step: number }) {
  return (
    <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-lg bg-[#1769C9] p-5 text-white shadow-[0_24px_60px_rgba(8,12,40,0.45)] sm:p-6">
      <p className="text-lg font-semibold leading-tight sm:text-xl">Windows protected your PC</p>
      <p className="mt-3 text-[12px] leading-5 text-white/90">
        Microsoft Defender SmartScreen prevented an unrecognised app from starting. Running this app might put your PC at risk.
      </p>
      <div className="relative mt-3 inline-block">
        <span className={`text-[12px] underline underline-offset-2 ${step === 1 ? 'font-semibold' : ''}`}>More info</span>
        {step === 1 && <PulseRing className="-inset-x-2 -inset-y-1" />}
      </div>
      <div className="mt-6 flex items-center justify-end gap-2.5">
        <AnimatePresence>
          {step === 2 && (
            <motion.span
              key="run"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="relative rounded-sm bg-white px-4 py-1.5 text-[12px] font-semibold text-[#1769C9]"
            >
              Run anyway
              <PulseRing className="-inset-1" />
            </motion.span>
          )}
        </AnimatePresence>
        <span className="rounded-sm border border-white/70 px-4 py-1.5 text-[12px] font-semibold">Don’t run</span>
      </div>
    </div>
  );
}

function MacStage({ step }: { step: number }) {
  return (
    <div className="mx-auto w-full max-w-[420px]">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="m0" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="rounded-2xl bg-[#F2F2F5]/95 p-5 text-center shadow-[0_24px_60px_rgba(8,12,40,0.45)]">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#8B78F1] to-[#5638C4] text-lg font-bold text-white">V</span>
            <p className="mt-3 text-sm font-semibold text-[#1D1D1F]">“VEYRA” Not Opened</p>
            <p className="mx-auto mt-1.5 max-w-[300px] text-[11px] leading-4 text-[#515154]">Apple could not verify that “VEYRA” is free of malware that may harm your Mac or compromise your privacy.</p>
            <div className="mt-4 flex flex-col gap-2">
              <span className="relative rounded-md bg-[#0A84FF] py-1.5 text-xs font-semibold text-white">
                Done
                <PulseRing className="-inset-1" />
              </span>
              <span className="rounded-md bg-white py-1.5 text-xs font-medium text-[#1D1D1F]">Move to Bin</span>
            </div>
          </motion.div>
        )}
        {step === 1 && (
          <motion.div key="m1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex overflow-hidden rounded-2xl bg-[#F2F2F5] shadow-[0_24px_60px_rgba(8,12,40,0.45)]">
            <div className="w-[42%] space-y-1 bg-[#E4E4EA] p-3 text-[11px] text-[#1D1D1F]">
              {['Wi-Fi', 'Notifications', 'Appearance'].map((row) => (
                <div key={row} className="rounded-md px-2 py-1.5 text-[#515154]">{row}</div>
              ))}
              <div className="relative rounded-md bg-[#0A84FF] px-2 py-1.5 font-semibold text-white">
                Privacy &amp; Security
                <PulseRing className="-inset-1" />
              </div>
            </div>
            <div className="flex-1 p-4 text-[11px] text-[#515154]">
              <p className="text-sm font-semibold text-[#1D1D1F]">Privacy &amp; Security</p>
              <div className="mt-3 h-2 w-4/5 rounded bg-[#D8D8DE]" />
              <div className="mt-2 h-2 w-3/5 rounded bg-[#D8D8DE]" />
              <div className="mt-2 h-2 w-2/3 rounded bg-[#D8D8DE]" />
            </div>
          </motion.div>
        )}
        {step === 2 && (
          <motion.div key="m2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="rounded-2xl bg-[#F2F2F5] p-5 shadow-[0_24px_60px_rgba(8,12,40,0.45)]">
            <p className="text-sm font-semibold text-[#1D1D1F]">Security</p>
            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-white p-3">
              <p className="text-[11px] leading-4 text-[#515154]">“VEYRA” was blocked to protect your Mac.</p>
              <span className="relative shrink-0 rounded-md bg-[#E8E8ED] px-3 py-1.5 text-[11px] font-semibold text-[#1D1D1F]">
                Open Anyway
                <PulseRing className="-inset-1" />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SafetyGuide() {
  const reduce = useReducedMotion();
  const [os, setOs] = useState<OsId>('windows');
  const [step, setStep] = useState(0);
  const [manual, setManual] = useState(false);
  const steps = walkthroughs[os].steps;

  useEffect(() => {
    if (reduce || manual) return;
    const timer = window.setInterval(() => setStep((current) => (current + 1) % 3), 3800);
    return () => window.clearInterval(timer);
  }, [reduce, manual, os]);

  const reasons = [
    {
      icon: Info,
      title: 'What the notice really says',
      text: 'Your computer is saying “I don’t recognise this publisher yet.” It is a reputation check, not a scan result, so it is still worth confirming the file’s fingerprint below.',
    },
    {
      icon: BadgeCheck,
      title: 'Why it appears',
      text: 'Apple and Microsoft charge publishers a yearly fee to be registered. VEYRA Desktop is new and is not registered with them yet, so both show a caution screen for it.',
    },
    {
      icon: ShieldCheck,
      title: 'Get it from here',
      text: 'This page is the official place to download VEYRA. Download from here, not from a forwarded link or a third-party mirror, and check the fingerprint.',
    },
    {
      icon: Fingerprint,
      title: 'Want to double-check?',
      text: 'Open “Check this file” next to your download and compare the code with the one on your computer. If they match, the file is exactly what we published.',
    },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
      <div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text }) => (
            <SpotlightCard key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-[#C6BDFB]">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#C5CCDF]">{text}</p>
            </SpotlightCard>
          ))}
        </div>
        <p className="mt-5 text-xs leading-5 text-[#AEB7CE]">Never switch off your antivirus or Windows security to install an app. You will not need to for VEYRA.</p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-4 sm:p-6">
        <div role="tablist" aria-label="Choose your computer" className="inline-flex rounded-xl border border-white/10 bg-[#0B1330]/60 p-1">
          {(Object.keys(walkthroughs) as OsId[]).map((id) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={os === id}
              onClick={() => {
                setOs(id);
                setStep(0);
                setManual(false);
              }}
              className={`relative inline-flex min-h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${os === id ? 'text-[#0B1330]' : 'text-[#C5CCDF] hover:text-white'}`}
            >
              {os === id && <motion.span layoutId="safety-tab" className="absolute inset-0 rounded-lg bg-white" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="relative inline-flex items-center gap-2">
                <Image src={walkthroughs[id].icon} alt="" aria-hidden="true" width={20} height={20} className={`h-4 w-4 object-contain ${os === id ? 'brightness-0' : 'brightness-0 invert'}`} />
                {walkthroughs[id].label}
              </span>
            </button>
          ))}
        </div>

        <div className="relative mt-5 grid min-h-[250px] place-items-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_30%_20%,#6B4FE0,#2B1F7A_70%)] p-5 sm:p-8">
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(circle,black,transparent_80%)]" />
          <div className="relative w-full">{os === 'windows' ? <WindowsStage step={step} /> : <MacStage step={step} />}</div>
        </div>

        <ol className="mt-5 space-y-2" aria-live="polite">
          {steps.map((item, index) => {
            const active = step === index;
            return (
              <li key={`${os}-${item.title}`}>
                <button
                  type="button"
                  onClick={() => {
                    setStep(index);
                    setManual(true);
                  }}
                  aria-current={active ? 'step' : undefined}
                  className={`flex w-full gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${active ? 'border-[#8B78F1]/60 bg-white/10' : 'border-transparent hover:bg-white/5'}`}
                >
                  <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${active ? 'bg-[#8B78F1] text-white' : 'bg-white/10 text-[#C5CCDF]'}`}>{index + 1}</span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{item.title}</span>
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.span
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="block overflow-hidden text-sm leading-6 text-[#C5CCDF]"
                        >
                          <span className="block pt-1">{item.text}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Install guide: one friendly accordion per computer type.          */
/* ================================================================== */

function CopyLine({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-2 flex items-center gap-2 rounded-lg bg-[#0B1330] py-1.5 pl-3 pr-1.5">
      <Terminal aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#8B78F1]" />
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12px] text-[#E4E7F0]">{command}</code>
      <button
        type="button"
        onClick={() => void copy()}
        aria-label={`Copy command: ${command}`}
        className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-md px-2 text-[11px] font-semibold text-[#C6BDFB] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B78F1]"
      >
        {copied ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

const installGuides: Array<{
  id: string;
  title: string;
  lead: string;
  icon: string;
  steps: Array<{ text: string; commands?: string[] }>;
  note: string;
}> = [
  {
    id: 'windows-install',
    title: 'Windows',
    lead: 'Windows PC · 64-bit',
    icon: '/brand/platforms/windows.svg',
    steps: [
      { text: 'Download the Windows installer. If you would rather not install anything, choose the portable app instead.' },
      { text: 'Open the file from your Downloads folder. If you see “Windows protected your PC”, click More info, then Run anyway.' },
      { text: 'Follow the short setup, open VEYRA from the Start menu and sign in.' },
    ],
    note: 'That blue screen appears because Windows does not recognise the publisher yet. Confirm the file came from this page and that its fingerprint under “Check this file” matches. If your antivirus reports malware, do not continue.',
  },
  {
    id: 'macos-install',
    title: 'Mac',
    lead: 'Intel or Apple silicon',
    icon: '/brand/platforms/apple.svg',
    steps: [
      { text: 'Pick the right build. Open the Apple menu → About This Mac. If you see “Chip: Apple M…” choose Apple silicon. If you see “Processor: Intel”, choose Intel.' },
      { text: 'Open the downloaded file and drag VEYRA into your Applications folder.' },
      { text: 'The first time, your Mac may say it cannot verify VEYRA. Click Done, then open System Settings → Privacy & Security, scroll down and click Open Anyway.' },
    ],
    note: 'Your Mac shows this because VEYRA is not registered with Apple yet. It is a one-time step, and only for a file you downloaded from this page and checked against its fingerprint.',
  },
  {
    id: 'linux-install',
    title: 'Linux',
    lead: '64-bit · pick the format for your system',
    icon: '/brand/platforms/linux.svg',
    steps: [
      { text: 'AppImage (works on most systems): make it runnable, then start it.', commands: ['chmod +x Veyra-*.AppImage', './Veyra-*.AppImage'] },
      { text: 'Ubuntu, Debian and friends:', commands: ['sudo apt install ./Veyra-*.deb'] },
      { text: 'Fedora and friends:', commands: ['sudo dnf install ./Veyra-*.rpm'] },
      { text: 'Compressed archive: unzip it, keep the files together and run the VEYRA program inside.' },
    ],
    note: 'Linux downloads come in different formats, so pick the one your system uses. VEYRA will not guess for you.',
  },
];

export function InstallGuide() {
  const [open, setOpen] = useState<string | null>(installGuides[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E4E7F0] overflow-hidden rounded-2xl border border-[#E4E7F0] bg-white">
      {installGuides.map((guide) => {
        const isOpen = open === guide.id;
        return (
          <div key={guide.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${guide.id}-panel`}
                onClick={() => setOpen(isOpen ? null : guide.id)}
                className="flex min-h-[72px] w-full items-center gap-4 px-5 text-left transition-colors hover:bg-[#FBFAFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6B4FE0]"
              >
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors ${isOpen ? 'bg-[#6B4FE0]' : 'bg-[#F1F2F7]'}`}>
                  <Image src={guide.icon} alt="" aria-hidden="true" width={24} height={24} className={`h-5 w-5 object-contain ${isOpen ? 'brightness-0 invert' : 'brightness-0 opacity-60'}`} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-semibold text-[#0B1330]">{guide.title}</span>
                  <span className="mt-0.5 block text-xs text-[#6B7694]">{guide.lead}</span>
                </span>
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#E4E7F0] text-[#596580] transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}>
                  <Plus aria-hidden="true" className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${guide.id}-panel`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-6 pt-1">
                    <ol className="space-y-4">
                      {guide.steps.map((step, index) => (
                        <li key={step.text} className="flex gap-3.5">
                          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#F0ECFF] text-[11px] font-bold text-[#5638C4]">{index + 1}</span>
                          <div className="min-w-0 flex-1 text-sm leading-6 text-[#596580]">
                            {step.text}
                            {step.commands?.map((command) => <CopyLine key={command} command={command} />)}
                          </div>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-5 flex gap-2.5 rounded-xl bg-[#F5F2FF] px-4 py-3 text-xs leading-5 text-[#4B3A9E]">
                      <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                      {guide.note}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
