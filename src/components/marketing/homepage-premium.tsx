'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, AudioLines, BookOpenCheck, Check, ChevronRight, CircleOff, Cpu, FileText, Fingerprint, Laptop, LockKeyhole, MessageSquareText, Monitor, ShieldCheck, Sparkles, Workflow } from 'lucide-react';

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={reduced ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>{children}</motion.div>;
}

function Intro({ eyebrow, title, description, centered = false }: { eyebrow: string; title: ReactNode; description: string; centered?: boolean }) {
  return <div className={centered ? 'mx-auto max-w-[720px] text-center' : 'max-w-[620px]'}>
    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7058D9]">{eyebrow}</p>
    <h2 className="mt-4 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.045em] text-[#101936] sm:text-[38px] lg:text-[46px]">{title}</h2>
    <p className="mt-4 text-[15px] leading-7 text-[#65708A] sm:text-[16px]">{description}</p>
  </div>;
}

function ProductWindow({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <div className={'overflow-hidden rounded-[17px] border border-[#DDE2EE] bg-white shadow-[0_24px_70px_rgba(20,31,67,0.14)] ' + className}>
    <div className="flex h-9 items-center gap-1.5 border-b border-[#E9ECF3] bg-[#FAFBFD] px-4">
      <span className="h-2 w-2 rounded-full bg-[#F08B83]" /><span className="h-2 w-2 rounded-full bg-[#E9C36A]" /><span className="h-2 w-2 rounded-full bg-[#79C89B]" />
      <span className="ml-3 text-[10px] font-medium tracking-wide text-[#929BB0]">VEYRA DESKTOP</span>
    </div>
    <div className="relative aspect-[16/10] bg-[#F3F5FA]">
      <Image src={src} alt={alt} fill priority={src.includes('dashboard-overview')} sizes="(max-width: 900px) 100vw, 55vw" className="object-cover object-top" />
    </div>
  </div>;
}

const features = [
  { n: '01', icon: BookOpenCheck, title: 'Practice with purpose', copy: 'Rehearse behavioural, technical, case-study and mixed interviews. Work from structured prompts and useful feedback, not generic scripts.', image: '/images/desktop/practice-studio.png', alt: 'VEYRA Practice Studio interface', tag: 'PRACTICE STUDIO' },
  { n: '02', icon: FileText, title: 'Bring your real experience', copy: 'Keep your CV, project notes and prepared stories together. Choose the material VEYRA can use so guidance stays connected to your work.', image: '/images/desktop/documents-library.png', alt: 'VEYRA Documents Library interface', tag: 'YOUR CONTEXT' },
  { n: '03', icon: MessageSquareText, title: 'Stay composed in the moment', copy: 'When live assistance is permitted, the compact Copilot helps organise a response while remaining separate from your meeting window.', image: '/images/desktop/live-copilot-overlay.png', alt: 'VEYRA Live Copilot desktop overlay', tag: 'LIVE COPILOT' },
];

const steps = [
  { icon: FileText, title: 'Prepare your context', copy: 'Add the CV, role details and project evidence you want available for the session.' },
  { icon: Workflow, title: 'Practise your approach', copy: 'Rehearse question types, sharpen your structure and identify where your examples need work.' },
  { icon: AudioLines, title: 'Use guidance when allowed', copy: 'Keep the desktop companion available for permitted sessions, with capture visibly under your control.' },
];

const controls = [
  'Microphone and screen capture start off.',
  'You decide when a session begins and ends.',
  'Confirmed experience stays distinct from AI-generated suggestions.',
  'Choose hosted AI, your own provider key, or compatible local models.',
];

export function HomepagePremium() {
  const reduced = useReducedMotion();
  return <main className="overflow-hidden bg-white text-[#101936]">
    <section className="relative isolate bg-[#F8F9FC]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DDE2EE] to-transparent" />
        <div className="absolute -right-40 -top-44 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(112,88,217,0.10),transparent_68%)]" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(83,139,210,0.08),transparent_70%)]" />
      </div>
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:px-12 lg:pb-24 lg:pt-32">
        <div className="relative z-10 max-w-[590px]">
          <Reveal><div className="inline-flex items-center gap-2 rounded-full border border-[#E1E4EF] bg-white/85 px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#58627B] shadow-sm"><span className="h-1.5 w-1.5 rounded-full bg-[#7058D9]" />THE INTERVIEW WORKSPACE</div></Reveal>
          <Reveal delay={0.06}><h1 className="mt-7 text-balance text-[42px] font-semibold leading-[1.04] tracking-[-0.055em] text-[#101936] sm:text-[54px] lg:text-[60px] xl:text-[66px]">Walk into every interview<span className="block text-[#7058D9]">better prepared.</span></h1></Reveal>
          <Reveal delay={0.12}><p className="mt-6 max-w-[510px] text-[16px] leading-[1.8] text-[#5F6A84] sm:text-[17px]">VEYRA brings interview practice, your own career context and optional desktop guidance into one considered workspace — built to help you think clearly and communicate your experience.</p></Reveal>
          <Reveal delay={0.18}><div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/download" className="group inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#6548D7] px-6 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(101,72,215,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#563BC2]">Explore VEYRA<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></Link>
            <Link href="/how-it-works" className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-[#DCE1EC] bg-white px-6 text-[14px] font-semibold text-[#27324F] transition-colors hover:border-[#B8AFE9] hover:bg-[#FBFAFF]">See how it works<ChevronRight className="h-4 w-4 text-[#7058D9]" /></Link>
          </div></Reveal>
          <Reveal delay={0.24}><div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#E2E6EF] pt-6 text-[12px] font-medium text-[#66718A]">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#7058D9]" />Privacy-first by design</span>
            <span className="inline-flex items-center gap-2"><CircleOff className="h-4 w-4 text-[#7058D9]" />Capture off by default</span>
          </div></Reveal>
        </div>
        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[700px] lg:ml-auto">
          <div className="relative px-1 pb-10 sm:px-3">
            <ProductWindow src="/images/desktop/dashboard-overview.png" alt="VEYRA Desktop dashboard and interview workspace" className="relative z-10" />
            <motion.div initial={reduced ? false : { opacity: 0, y: 16, x: 10 }} whileInView={reduced ? undefined : { opacity: 1, y: 0, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.25 }} className="absolute -bottom-1 right-0 z-20 w-[48%] max-w-[300px] sm:-right-2">
              <ProductWindow src="/images/desktop/live-copilot-overlay.png" alt="VEYRA Live Copilot compact overlay" className="rounded-[13px] shadow-[0_18px_48px_rgba(15,25,55,0.22)]" />
            </motion.div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[11px] font-semibold tracking-wide text-[#78829A] sm:justify-end">
            <span className="inline-flex items-center gap-2"><Image src="/brand/platforms/windows.svg" alt="" width={15} height={15} />WINDOWS</span>
            <span className="inline-flex items-center gap-2"><Image src="/brand/platforms/apple.svg" alt="" width={15} height={15} />macOS</span>
            <span className="inline-flex items-center gap-2"><Image src="/brand/platforms/linux.svg" alt="" width={15} height={15} />LINUX</span>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="border-y border-[#E9ECF2] bg-white">
      <div className="mx-auto grid max-w-[1200px] gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:px-12">
        {[
          { icon: Laptop, title: 'One desktop workspace', text: 'Practice and prepare in one place.' },
          { icon: Fingerprint, title: 'Your context stays yours', text: 'You choose what information is used.' },
          { icon: MousePointer2, title: 'You stay in control', text: 'Clear, deliberate controls for every session.' },
        ].map(({ icon: Icon, title, text }) => <div key={title} className="flex items-start gap-3 sm:justify-center">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#F1EEFC] text-[#6548D7]"><Icon className="h-[17px] w-[17px]" /></span>
          <div><p className="text-[13px] font-semibold text-[#202B49]">{title}</p><p className="mt-1 text-[12px] leading-5 text-[#7A849A]">{text}</p></div>
        </div>)}
      </div>
    </section>

    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal><Intro eyebrow="A clearer way to prepare" title={<>Everything that matters, <span className="text-[#7058D9]">in one workspace.</span></>} description="A practical set of tools for the work before an interview and the moments when you need to think on your feet." /></Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {features.map(({ n, icon: Icon, title, copy, image, alt, tag }, i) => <Reveal key={n} delay={i * 0.06}>
            <motion.article whileHover={reduced ? undefined : { y: -4 }} transition={{ duration: 0.2 }} className="group h-full overflow-hidden rounded-[16px] border border-[#E5E8F0] bg-white shadow-[0_5px_20px_rgba(20,31,67,0.035)] transition-shadow hover:shadow-[0_18px_42px_rgba(20,31,67,0.09)]">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F2F4F9]"><Image src={image} alt={alt} fill sizes="(max-width: 900px) 100vw, 33vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]" /></div>
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between"><span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.15em] text-[#7058D9]"><Icon className="h-3.5 w-3.5" />{tag}</span><span className="text-[11px] font-semibold tabular-nums text-[#A1A9BA]">{n}</span></div>
                <h3 className="mt-4 text-[21px] font-semibold tracking-[-0.03em] text-[#17213D]">{title}</h3>
                <p className="mt-2 text-[13px] leading-[1.75] text-[#68738B]">{copy}</p>
              </div>
            </motion.article>
          </Reveal>)}
        </div>
      </div>
    </section>


    <section className="bg-white py-10 sm:py-14">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-5 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7058D9]">Made for the questions that come up</p>
          <p className="mt-2 text-[14px] leading-6 text-[#68738B]">Behavioural · Technical · Coding · System design · Case study · Communication</p>
        </div>
        <Link href="/features" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#6548D7] hover:text-[#4E35B6]">Explore all capabilities<ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>

    <section className="bg-[#F7F8FB] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20 lg:px-12">
        <Reveal><Intro eyebrow="A workflow that makes sense" title={<>From preparation to <span className="text-[#7058D9]">the conversation.</span></>} description="VEYRA is designed around the way candidates prepare: collect your evidence, practise your answers, then keep optional guidance close at hand." />
          <Link href="/how-it-works" className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-[#6548D7] hover:text-[#4E35B6]">Explore the workflow<ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
        <div className="divide-y divide-[#E2E6EF] border-y border-[#E2E6EF]">
          {steps.map(({ icon: Icon, title, copy }, i) => <Reveal key={title} delay={i * 0.07}>
            <div className="grid gap-4 py-6 sm:grid-cols-[52px_1fr] sm:gap-5 sm:py-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-[#E1DDF4] bg-white text-[#6548D7] shadow-sm"><Icon className="h-5 w-5" /></div>
              <div><p className="text-[10px] font-semibold tracking-[0.18em] text-[#8D96AA]">STEP 0{i + 1}</p><h3 className="mt-1.5 text-[18px] font-semibold tracking-[-0.025em] text-[#17213D]">{title}</h3><p className="mt-2 max-w-[580px] text-[13px] leading-6 text-[#68738B]">{copy}</p></div>
            </div>
          </Reveal>)}
        </div>
      </div>
    </section>

    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-12">
        <Reveal className="order-2 lg:order-1"><ProductWindow src="/images/desktop/settings-privacy.png" alt="VEYRA Desktop privacy and capture settings" /></Reveal>
        <Reveal className="order-1 lg:order-2">
          <Intro eyebrow="Control is part of the product" title={<>Helpful technology. <span className="text-[#7058D9]">Your decisions.</span></>} description="Privacy is not a decorative promise on the page. VEYRA is designed to make important choices visible in the desktop experience." />
          <ul className="mt-7 space-y-4">{controls.map(item => <li key={item} className="flex items-start gap-3 text-[13px] leading-6 text-[#596680]"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEEAFB] text-[#6548D7]"><Check className="h-3 w-3" /></span>{item}</li>)}</ul>
          <Link href="/privacy" className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-[#6548D7] hover:text-[#4E35B6]">Read about privacy<ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </div>
    </section>

    <section className="bg-[#101936] py-20 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal><Intro centered eyebrow="Choose your AI setup" title={<>Your workflow. <span className="text-[#B9A9FF]">Your AI preferences.</span></>} description="Start with the setup that suits you. VEYRA keeps the options understandable, with compatibility and usage limits made clear in the product." /></Reveal>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Sparkles, title: 'VEYRA hosted', body: 'A straightforward managed experience.' },
            { icon: Cpu, title: 'Local models', body: 'Run compatible models on your device.' },
            { icon: LockKeyhole, title: 'Bring your own key', body: 'Connect a supported AI provider.' },
            { icon: AudioLines, title: 'Usage credits', body: 'Use pay-as-you-go capacity when needed.' },
          ].map(({ icon: Icon, title, body }, i) => <Reveal key={title} delay={i * 0.05}><div className="h-full rounded-[14px] border border-white/10 bg-white/[0.045] p-5 transition-colors hover:border-[#9A85F5]/45 hover:bg-white/[0.075]">
            <span className="flex h-10 w-10 items-center justify-center rounded-[11px] bg-[#7660D8]/20 text-[#C8BCFF]"><Icon className="h-[18px] w-[18px]" /></span>
            <h3 className="mt-5 text-[15px] font-semibold text-white">{title}</h3><p className="mt-2 text-[12px] leading-5 text-[#B2BAD0]">{body}</p>
          </div></Reveal>)}
        </div>
        <p className="mt-6 text-center text-[11px] leading-5 text-[#9DA8C2]">Availability depends on your plan, provider configuration and device compatibility.</p>
      </div>
    </section>


    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:px-12">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7058D9]">Good to know</p>
          <h2 className="mt-4 text-[30px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#101936] sm:text-[38px]">A few things worth knowing.</h2>
          <p className="mt-4 max-w-[360px] text-[14px] leading-7 text-[#68738B]">Clear answers about how VEYRA works, what it can access and how you stay in control.</p>
          <Link href="/faq" className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#6548D7] hover:text-[#4E35B6]">Visit the full FAQ<ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="divide-y divide-[#E7EAF1] border-y border-[#E7EAF1]">
          <details className="group py-5" open>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-[#1B2643] marker:hidden">Does VEYRA listen or record automatically?<ChevronRight className="h-4 w-4 shrink-0 text-[#7058D9] transition-transform group-open:rotate-90" /></summary>
            <p className="mt-3 max-w-[650px] text-[13px] leading-6 text-[#68738B]">No. Microphone and screen capture are off by default. You start and stop capture yourself in VEYRA Desktop, with its status kept visible.</p>
          </details>
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-[#1B2643] marker:hidden">Can I use my own CV and project information?<ChevronRight className="h-4 w-4 shrink-0 text-[#7058D9] transition-transform group-open:rotate-90" /></summary>
            <p className="mt-3 max-w-[650px] text-[13px] leading-6 text-[#68738B]">Yes. You can add candidate documents and choose the context available to a session. Confirmed facts remain separate from generated suggestions.</p>
          </details>
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-[#1B2643] marker:hidden">Do I need to configure an AI provider?<ChevronRight className="h-4 w-4 shrink-0 text-[#7058D9] transition-transform group-open:rotate-90" /></summary>
            <p className="mt-3 max-w-[650px] text-[13px] leading-6 text-[#68738B]">Not necessarily. VEYRA offers a hosted option, with credits, supported provider keys and compatible local models available depending on your plan and setup.</p>
          </details>
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-[#1B2643] marker:hidden">Can I use VEYRA on Windows, macOS and Linux?<ChevronRight className="h-4 w-4 shrink-0 text-[#7058D9] transition-transform group-open:rotate-90" /></summary>
            <p className="mt-3 max-w-[650px] text-[13px] leading-6 text-[#68738B]">VEYRA Desktop provides builds for Windows, macOS and Linux. The available installer depends on your operating system and processor architecture.</p>
          </details>
        </div>
      </div>
    </section>

    <section className="bg-[#F8F9FC] py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1120px] gap-7 px-5 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-12">
        <div><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7058D9]">Responsible use</p>
          <h2 className="mt-3 max-w-[700px] text-[23px] font-semibold leading-tight tracking-[-0.035em] text-[#17213D] sm:text-[28px]">Built for preparation, practice and permitted assistance.</h2>
          <p className="mt-3 max-w-[720px] text-[13px] leading-6 text-[#68738B]">Use VEYRA in ways allowed by the employer, school or platform hosting your interview. If live assistance is not permitted, respect that policy. Your own judgement and experience remain central.</p>
        </div>
        <Link href="/privacy" className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[9px] border border-[#DDE2EC] bg-white px-5 text-[12px] font-semibold text-[#27324F] transition-colors hover:border-[#B8AFE9] hover:text-[#6548D7]">Privacy & responsible use<ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>

    <section className="relative overflow-hidden bg-[#0B1330] px-5 py-20 text-center text-white sm:px-8 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(112,88,217,0.32),transparent_55%)]" />
      <Reveal className="relative mx-auto max-w-[760px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9A9FF]">Make preparation count</p>
        <h2 className="mt-5 text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-[48px] lg:text-[56px]">Bring your experience.<span className="block text-[#B9A9FF]">Make your next answer stronger.</span></h2>
        <p className="mx-auto mt-5 max-w-[540px] text-[14px] leading-7 text-[#C2C9DA]">Start with the desktop workspace built around your preparation, your context and your control.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/download" className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-white px-6 text-[13px] font-semibold text-[#17213D] transition-colors hover:bg-[#F0EDFC]">Get VEYRA<ArrowRight className="h-4 w-4" /></Link>
          <Link href="/pricing" className="inline-flex h-12 items-center justify-center justify-center rounded-[10px] border border-white/25 px-6 text-[13px] font-semibold text-white transition-colors hover:bg-white/10">Explore options</Link>
        </div>
      </Reveal>
    </section>
  </main>;
}
