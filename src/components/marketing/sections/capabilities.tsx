'use client';

import Link from 'next/link';
import {
  Mic2,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section, Wrap } from '@/components/marketing/section';
import { FEATURES } from '@/lib/marketing-content';
import { motion } from 'framer-motion';

const CAPABILITY_GROUPS = [
  {
    id: 'live-assistance',
    title: 'Live interview assistance',
    icon: Mic2,
    items: [
      { title: 'Optional, labelled suggestions', body: 'AI-generated suggestions during a supported capture session, clearly marked — never presented as your confirmed experience.' },
      { title: 'Capture status visible', body: 'You see that capture is running while a session is active. Pause or stop controls belong to your Desktop session.' },
      { title: 'Manual question path', body: 'When capture is not used, a manual path lets you work with VEYRA suggestions directly.' },
    ],
  },
  {
    id: 'preparation',
    title: 'Interview preparation',
    icon: FileText,
    items: [
      { title: 'Candidate-provided context', body: 'Your CV, notes, and target role form the context VEYRA uses. You choose what to include and review it before a session.' },
      { title: 'STAR story practice', body: 'Prepare situation, task, action, and response stories with your own context.' },
      { title: 'Provider choice', body: 'VEYRA Desktop shows processing options configured for your setup — service, your own key, or local models — subject to release and device.' },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy-conscious design',
    icon: ShieldCheck,
    items: [
      { title: 'Capture under your control', body: 'Microphone and screen capture are off by default. Nothing is captured unless you start a session.' },
      { title: 'Verified vs suggested', body: 'VEYRA distinguishes candidate-provided context from AI-generated suggestions so an unverified idea is not presented as your experience.' },
      { title: 'Your provider, your data', body: 'Bring-your-own-key options depend on supported providers. Local model use depends on installed runtimes and compatible hardware.' },
    ],
  },
];

export function CapabilitiesSection() {
  return (
    <Section ground="canvas" h={1}>
      <Wrap>
        <div className="flex flex-col gap-8 min-[900px]:flex-row min-[900px]:items-start">
          <div className="min-w-0 max-w-[520px]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4FE0]">Core capabilities</p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-tight text-[#0F1B3D] min-[900px]:text-[36px] min-[900px]:leading-[44px]">
              What VEYRA can do
            </h2>
            <p className="mt-4 text-[15px] leading-[24px] text-[#3B4766]">
              {FEATURES.intro}
            </p>
          </div>

          <div className="flex-1 grid gap-4 min-[900px]:grid-cols-3">
            {CAPABILITY_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-[12px] border border-[#E4E7F0] bg-white p-6 shadow-[0_8px_24px_rgba(15,27,61,0.06)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#F3F4F6] text-[#6B4FE0] mb-4">
                  <group.icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-[#0F1B3D]">{group.title}</h3>
                <ul className="mt-3 space-y-3 text-sm text-[#3B4766] leading-[1.6]">
                  {group.items.map((item) => (
                    <li key={item.title} className="flex items-start gap-2.5">
                      <span className="mt-[2px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#6B4FE0]" aria-hidden="true" />
                      <span>{item.body}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Wrap>
    </Section>
  );
}
