'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, type Variants } from 'framer-motion';
import { ArrowRight, Braces, Cpu, Globe, LayoutGrid, MicOff, Monitor, Play, ShieldCheck, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const EASE = [0.22, 1, 0.36, 1] as const;

const CAPABILITIES = [
  { icon: Monitor, label: 'Windows · macOS · Linux' },
  { icon: MicOff, label: 'Capture off by default' },
  { icon: Cpu, label: 'Cloud · BYOK · Local' },
];

const INDEX_LINKS = [
  { href: '#system-wide', label: 'System-wide' },
  { href: '#context', label: 'Context intelligence' },
  { href: '#voice', label: 'Voice' },
  { href: '#modes', label: 'Interview modes' },
  { href: '#memory', label: 'Candidate memory' },
  { href: '#ai', label: 'AI flexibility' },
  { href: '#control', label: 'Privacy & control' },
  { href: '#roadmap', label: 'What is next' },
];

const APP_RAIL = [
  { icon: Video, label: 'Video calls' },
  { icon: Braces, label: 'Code editors' },
  { icon: Globe, label: 'Browser assessments' },
  { icon: LayoutGrid, label: 'Design tools' },
];

export function FeaturesHero() {
  const reduceMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 140, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 140, damping: 22 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 7);
    rotateX.set(py * -6);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const copyRise = (delay: number, y = 12): Variants => ({
    hidden: { y },
    show: {
      y: 0,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.55, delay, ease: EASE },
    },
  });

  const reveal = (delay: number, y = 18): Variants => ({
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.65, delay, ease: EASE },
    },
  });

  return (
    <section className="relative overflow-hidden bg-[#FBFAFF] pb-10 pt-24 sm:pt-28 min-[900px]:pb-14 min-[900px]:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(107,79,224,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(107,79,224,0.06) 1px, transparent 1px)',
            backgroundSize: '76px 76px',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 55% 18%, #000 5%, transparent 76%)',
            maskImage: 'radial-gradient(ellipse 80% 70% at 55% 18%, #000 5%, transparent 76%)',
          }}
        />
        <div className="absolute left-1/2 top-[-280px] h-[560px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.11),transparent_68%)]" />
        <div className="absolute left-5 top-8 h-10 w-10 border-l border-t border-[#6B4FE0]/25 min-[700px]:left-12" />
        <div className="absolute right-5 top-8 h-10 w-10 border-r border-t border-[#6B4FE0]/25 min-[700px]:right-12" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid items-center gap-12 min-[1024px]:grid-cols-12 min-[1024px]:gap-10">
          <div className="min-[1024px]:col-span-5">
            <motion.div initial="hidden" animate="show" variants={copyRise(0.02)}>
              <ChapterLabel>Features / System-wide copilot</ChapterLabel>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              variants={copyRise(0.1)}
              className="mt-5 text-balance text-[38px] font-bold leading-[1.05] tracking-[-0.035em] text-[#0F1B3D] min-[700px]:text-[50px] min-[1024px]:text-[52px] min-[1280px]:text-[58px]"
            >
              A copilot that works
              <span className="block text-[#6B4FE0]">where your interview happens.</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={copyRise(0.18)}
              className="mt-5 max-w-[540px] text-[16px] leading-[1.7] text-[#3B4766] min-[700px]:text-[17px]"
            >
              VEYRA is a desktop interview copilot, not a single browser tab. It is designed to work
              across the applications your interview already uses — with visible controls, your own
              candidate context, and capture that starts only when you do.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={copyRise(0.26)}
              className="mt-8 flex flex-col gap-3 min-[520px]:flex-row"
            >
              <Link href="/download" className="w-full min-[520px]:w-auto">
                <Button
                  size="lg"
                  className="h-12 w-full rounded-[12px] bg-[#6B4FE0] px-6 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(107,79,224,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#5638C4] hover:shadow-[0_16px_34px_rgba(107,79,224,0.34)] active:translate-y-0 min-[520px]:w-auto"
                >
                  Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/how-it-works" className="w-full min-[520px]:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 w-full rounded-[12px] border-[#D8DDEA] bg-white px-6 text-[15px] font-semibold text-[#0F1B3D] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#6B4FE0] hover:text-[#6B4FE0] min-[520px]:w-auto"
                >
                  <Play aria-hidden="true" className="h-4 w-4 fill-current text-[#6B4FE0]" />
                  See how it works
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={copyRise(0.34)}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5"
            >
              {CAPABILITIES.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 text-[12px] font-medium text-[#59627B]">
                  <Icon aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                  {label}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={reveal(0.22, 24)}
            className="relative min-[1024px]:col-span-7"
          >
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              className="relative mx-auto w-full max-w-[760px] [perspective:1400px]"
            >
              <motion.div style={{ rotateX, rotateY }} className="relative will-change-transform">
                <div className="overflow-hidden rounded-[20px] border border-[#DDE1EC] bg-white shadow-[0_34px_90px_rgba(15,27,61,0.18)]">
                  <div className="flex items-center justify-between gap-3 border-b border-[#E4E7F0] bg-[#F7F8FC] px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span aria-hidden="true" className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                        <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                        <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                        VEYRA Desktop · workspace
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6B4FE0]/20 bg-[#F5F2FF] px-2 py-1 text-[9px] font-semibold text-[#5638C4]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#6B4FE0]" aria-hidden="true" />
                      System-wide
                    </span>
                  </div>

                  <div className="relative bg-[#EEF0F6] p-2.5 min-[700px]:p-3">
                    <div className="overflow-hidden rounded-[12px] border border-[#DDE1EC] bg-white">
                      <Image
                        src="/images/desktop/dashboard-overview.png"
                        alt="Captured VEYRA Desktop workspace showing execution mode, configured providers, local runtime and capture status"
                        width={1440}
                        height={960}
                        priority
                        unoptimized
                        className="h-auto w-full object-top"
                      />
                    </div>

                    <div className="absolute -left-2 top-8 hidden flex-col gap-2 min-[700px]:flex">
                      {APP_RAIL.map(({ icon: Icon, label }) => (
                        <span
                          key={label}
                          title={label}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-[#DDE1EC] bg-white/95 text-[#3B4766] shadow-[0_8px_20px_rgba(15,27,61,0.10)] backdrop-blur"
                        >
                          <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 20, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 130, damping: 20, delay: 0.62 }}
                  className="absolute -bottom-6 right-2 w-[44%] overflow-hidden rounded-[14px] border border-white bg-white shadow-[0_22px_50px_rgba(15,27,61,0.26)] min-[560px]:right-4 min-[900px]:-right-4 min-[900px]:-bottom-7 min-[900px]:w-[40%]"
                >
                  <Image
                    src="/images/desktop/live-copilot-overlay.png"
                    alt="Captured VEYRA Live Copilot overlay with microphone and screen capture off and a manual question field"
                    width={420}
                    height={480}
                    priority
                    unoptimized
                    className="h-auto w-full"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.9, ease: EASE }}
                  className="absolute -left-2 top-2 hidden rounded-[10px] border border-[#E4E7F0] bg-white px-3 py-2 shadow-[0_12px_28px_rgba(15,27,61,0.12)] min-[560px]:block min-[900px]:-left-5"
                >
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">Context ready</span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-[#0F1B3D]">CV · STAR stories · Role notes</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.4, delay: 1.02, ease: EASE }}
                  className="absolute -bottom-5 left-2 hidden items-center gap-2 rounded-full border border-[#E4E7F0] bg-white px-3 py-1.5 text-[10px] font-semibold text-[#3B4766] shadow-[0_10px_24px_rgba(15,27,61,0.12)] min-[700px]:inline-flex min-[900px]:left-4"
                >
                  <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                  Visible controls · capture off
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 border-t border-[#E4E7F0] pt-5 min-[900px]:mt-16">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="mr-1 shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9AA1B8]">In this page</span>
            {INDEX_LINKS.map((link, index) => (
              <span key={link.href} className="flex shrink-0 items-center gap-2">
                {index > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#CBD5E1]" />}
                <Link
                  href={link.href}
                  className="rounded-full px-2.5 py-1.5 text-[11px] font-medium text-[#6B7694] transition-colors hover:bg-white hover:text-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
