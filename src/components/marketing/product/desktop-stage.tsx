import type { ReactNode } from 'react';
import { Activity, Braces, Globe, LayoutGrid, MessageSquare, Monitor, Video } from 'lucide-react';

export type DesktopContext = 'video' | 'code' | 'browser' | 'design';

const CONTEXT_META: Record<DesktopContext, { label: string; icon: typeof Video }> = {
  video: { label: 'Video interview', icon: Video },
  code: { label: 'Coding assessment', icon: Braces },
  browser: { label: 'Browser assessment', icon: Globe },
  design: { label: 'Portfolio review', icon: LayoutGrid },
};

function WindowBar({ dark = false, title }: { dark?: boolean; title: string }) {
  return (
    <div
      className={[
        'flex items-center gap-2 border-b px-3 py-2',
        dark ? 'border-white/10 bg-white/[0.04]' : 'border-[#E4E7F0] bg-[#F7F8FC]',
      ].join(' ')}
    >
      <span aria-hidden="true" className="flex items-center gap-1">
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-white/25' : 'bg-[#CBD5E1]'}`} />
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-white/25' : 'bg-[#CBD5E1]'}`} />
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-white/25' : 'bg-[#CBD5E1]'}`} />
      </span>
      <span className={`truncate text-[9px] font-semibold ${dark ? 'text-slate-400' : 'text-[#6B7694]'}`}>{title}</span>
    </div>
  );
}

function VideoApp() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[#1F2436] bg-[#141722] shadow-[0_18px_40px_rgba(11,19,48,0.28)]">
      <WindowBar dark title="Video interview · illustrative" />
      <div className="grid flex-1 grid-cols-2 gap-1.5 p-2">
        {[
          { initials: 'R', tone: 'bg-[#2C3147]', label: 'Interviewer' },
          { initials: 'A', tone: 'bg-[#343A56]', label: 'You' },
          { initials: 'M', tone: 'bg-[#272C40]', label: 'Panellist' },
          { initials: 'S', tone: 'bg-[#30364F]', label: 'Panellist' },
        ].map((tile, index) => (
          <div key={index} className={`relative grid place-items-center rounded-md ${tile.tone}`}>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-[11px] font-semibold text-white/80">
              {tile.initials}
            </span>
            <span className="absolute bottom-1 left-1.5 text-[7px] font-medium text-white/55">{tile.label}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-1.5 border-t border-white/10 bg-[#0E1017] px-2 py-2">
        {[1, 2, 3, 4, 5].map((item) => (
          <span key={item} className={`h-4 w-4 rounded-full ${item === 4 ? 'bg-[#C23B3B]' : 'bg-[#343A50]'}`} />
        ))}
      </div>
    </div>
  );
}

function CodeApp() {
  const lines = [
    ['def', ' longest_unique_window(items):'],
    ['  seen', ' = {}'],
    ['  left', ' = 0'],
    ['  best', ' = 0'],
    ['  for', ' right, val in enumerate(items):'],
    ['    if', ' val in seen and seen[val] >= left:'],
    ['      left', ' = seen[val] + 1'],
    ['    seen', '[val] = right'],
    ['    best', ' = max(best, right - left + 1)'],
    ['  return', ' best'],
  ];

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[#1F2436] bg-[#0E1220] shadow-[0_18px_40px_rgba(11,19,48,0.3)]">
      <WindowBar dark title="solution.py · coding assessment" />
      <div className="flex items-center gap-3 border-b border-white/10 px-3 py-1.5 text-[8px] font-medium">
        <span className="border-b border-[#8B7BF7] pb-1 text-[#C7BFFF]">Solution.py</span>
        <span className="text-slate-500">Tests</span>
        <span className="text-slate-500">Notes</span>
      </div>
      <div className="flex-1 overflow-hidden p-2.5 font-mono text-[8px] leading-[1.65] min-[700px]:text-[9px]">
        {lines.map(([keyword, rest], index) => (
          <div key={index} className="flex gap-2.5">
            <span className="w-3 shrink-0 text-right text-slate-600">{index + 1}</span>
            <span className="text-[#C792EA]">{keyword}</span>
            <span className="text-[#A6ACCD]">{rest}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-white/10 px-3 py-1.5 text-[7px] text-slate-500">
        <span className="inline-flex items-center gap-1"><Activity className="h-2.5 w-2.5" /> O(n) time · O(k) space</span>
        <span>2 tests passing</span>
      </div>
    </div>
  );
}

function BrowserApp() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[#D8DDEA] bg-white shadow-[0_18px_40px_rgba(15,27,61,0.18)]">
      <WindowBar title="Assessment · Question 3 of 8" />
      <div className="flex items-center gap-2 border-b border-[#EEF0F6] px-3 py-1.5">
        <span className="h-3 flex-1 rounded-full bg-[#F1F3F8]" />
        <span className="h-3 w-3 rounded-full bg-[#F1F3F8]" />
      </div>
      <div className="flex-1 p-3.5">
        <p className="text-[8px] font-semibold uppercase tracking-[0.12em] text-[#6B4FE0]">Scenario</p>
        <p className="mt-1.5 text-[10px] font-semibold leading-4 text-[#0F1B3D]">
          A release is slipping and two teams disagree on the rollback plan. What do you do first?
        </p>
        <div className="mt-3 space-y-1.5">
          {['Escalate immediately to leadership', 'Compare options with the on-call data', 'Wait for the next stand-up'].map((option, index) => (
            <div key={option} className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-[8px] ${index === 1 ? 'border-[#6B4FE0]/40 bg-[#F5F2FF] text-[#5638C4]' : 'border-[#E4E7F0] text-[#3B4766]'}`}>
              <span className={`h-2.5 w-2.5 rounded-full border ${index === 1 ? 'border-[#6B4FE0] bg-[#6B4FE0]' : 'border-[#CBD5E1]'}`} />
              {option}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#EEF0F6] px-3 py-2 text-[7px] text-[#6B7694]">
        <span>Time remaining 12:40</span>
        <span className="rounded bg-[#6B4FE0] px-2 py-1 font-semibold text-white">Next</span>
      </div>
    </div>
  );
}

function DesignApp() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[#D8DDEA] bg-[#EEF0F5] shadow-[0_18px_40px_rgba(15,27,61,0.18)]">
      <WindowBar title="Portfolio review · case study" />
      <div className="flex items-center gap-2 border-b border-[#DDE1EA] bg-white px-3 py-1.5">
        <span className="h-3 w-3 rounded-sm bg-[#6B4FE0]" />
        <span className="text-[8px] font-semibold text-[#3B4766]">Case study</span>
        <span className="flex-1" />
        <span className="h-2.5 w-6 rounded bg-[#E4E7F0]" />
        <span className="h-2.5 w-6 rounded bg-[#E4E7F0]" />
      </div>
      <div className="relative flex-1 p-3">
        <div className="absolute left-2 top-3 h-[86%] w-5 rounded bg-white" />
        <div className="ml-7 h-full rounded-md border border-[#D8DDEA] bg-white p-2.5">
          <div className="h-2 w-1/3 rounded-full bg-[#DDE1EA]" />
          <div className="mt-2 h-16 rounded bg-[linear-gradient(135deg,#E9E4FF,#F6F3FF)] p-2">
            <span className="block h-6 w-6 rounded-md bg-[#C9B8FF]" />
            <span className="mt-2 block h-1.5 w-2/3 rounded-full bg-[#D8CFFF]" />
            <span className="mt-1 block h-1.5 w-1/2 rounded-full bg-[#E4DDFF]" />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <span className="h-7 rounded bg-[#F1F3F8]" />
            <span className="h-7 rounded bg-[#F1F3F8]" />
          </div>
        </div>
      </div>
    </div>
  );
}

const CONTEXT_APPS: Record<DesktopContext, ReactNode> = {
  video: <VideoApp />,
  code: <CodeApp />,
  browser: <BrowserApp />,
  design: <DesignApp />,
};

/**
 * An illustrative desktop workspace. The context app changes to show the
 * breadth of environments VEYRA is designed for; it is not a claim that every
 * third-party application has a dedicated integration.
 */
export function DesktopStage({
  context,
  children,
  className = '',
  label = 'Illustrative desktop · no capture active',
}: {
  context: DesktopContext;
  children?: ReactNode;
  className?: string;
  label?: string;
}) {
  const meta = CONTEXT_META[context];
  const Icon = meta.icon;

  return (
    <div
      className={[
        'relative overflow-hidden rounded-[20px] border border-[#D8DDEA] bg-[#E7E9F1] shadow-[0_30px_80px_rgba(15,27,61,0.16)]',
        className,
      ].join(' ')}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_10%,rgba(107,79,224,0.18),transparent_55%),radial-gradient(ellipse_at_90%_90%,rgba(43,108,176,0.12),transparent_50%)]" />
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: 'linear-gradient(to right, rgba(15,27,61,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,27,61,0.06) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />

      <div className="relative flex items-center justify-between gap-3 border-b border-[#D5DAE6] bg-white/55 px-4 py-2 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-md bg-[#0B1330] text-white">
            <Monitor className="h-3 w-3" />
          </span>
          <span className="text-[10px] font-semibold text-[#3B4766]">Desktop workspace</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8DDEA] bg-white/80 px-2 py-1 text-[9px] font-semibold text-[#3B4766]">
            <Icon aria-hidden="true" className="h-3 w-3 text-[#6B4FE0]" />
            {meta.label}
          </span>
          <span className="hidden text-[9px] font-medium text-[#6B7694] min-[560px]:inline">09:41</span>
        </div>
      </div>

      <div className="relative h-[400px] w-full min-[700px]:h-[400px] min-[980px]:h-[440px]">
        <div aria-hidden="true" className="absolute inset-y-6 left-0 hidden w-12 flex-col items-center gap-3 min-[700px]:flex">
          {[Video, Braces, Globe, LayoutGrid, MessageSquare].map((AppIcon, index) => (
            <span
              key={index}
              className={`grid h-7 w-7 place-items-center rounded-lg border text-[#3B4766] ${
                index === ['video', 'code', 'browser', 'design'].indexOf(context)
                  ? 'border-[#6B4FE0]/30 bg-white text-[#6B4FE0] shadow-sm'
                  : 'border-transparent bg-white/45'
              }`}
            >
              <AppIcon className="h-3.5 w-3.5" />
            </span>
          ))}
        </div>

        <div className="absolute left-2 top-3 h-[52%] w-[70%] min-[700px]:left-[11%] min-[700px]:top-[9%] min-[700px]:h-[76%] min-[700px]:w-[62%]">
          {CONTEXT_APPS[context]}
        </div>

        {children ? (
          <div className="absolute bottom-3 right-2 w-[86%] min-[700px]:bottom-5 min-[700px]:right-5 min-[700px]:w-[46%]">
            {children}
          </div>
        ) : null}
      </div>

      <div className="relative flex items-center justify-between gap-3 border-t border-[#D5DAE6] bg-white/55 px-4 py-2 backdrop-blur-sm">
        <p className="text-[9px] font-medium text-[#6B7694]">{label}</p>
        <span className="hidden items-center gap-1.5 text-[9px] font-medium text-[#6B7694] min-[560px]:inline-flex">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#1F8A5B]" />
          Permission-based
        </span>
      </div>
    </div>
  );
}
