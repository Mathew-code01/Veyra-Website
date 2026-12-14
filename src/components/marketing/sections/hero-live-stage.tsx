'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AudioLines,
  Check,
  FileText,
  MessageSquareText,
  Mic,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';

const portraitA = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=88';
const portraitB = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=88';

export function HeroLiveStage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto mt-16 max-w-[1160px] sm:mt-20 lg:mt-24">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-x-12 -inset-y-10 rounded-[48px] bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.18),transparent_68%)] blur-2xl" />
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 36, rotateX: 5, scale: 0.975 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.9, ease: [0.2, 0.75, 0.25, 1] }}
        style={{ transformPerspective: 1400 }}
        className="relative"
      >
        <div className="relative rounded-[25px] border border-[#DCDDED] bg-white p-2.5 shadow-[0_38px_110px_rgba(22,25,65,0.18)] sm:rounded-[30px] sm:p-3.5">
          <div className="flex h-10 items-center justify-between px-2 sm:px-4">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F08B83]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E9C36A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#79C89B]" />
            </div>
            <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#8790A8] sm:text-[10px]">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#F0EDFF]"><Image src="/brand/veyra-mark.svg" alt="" width={17} height={17} /></span>
              VEYRA DESKTOP <span className="text-[#C4C8D5]">/</span> SESSION PREVIEW
            </div>
            <span className="w-8" />
          </div>

          <div className="relative overflow-hidden rounded-[17px] border border-[#E6E8F0] bg-[#10172F] p-3 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A5ACBF]">Interview workspace</p>
                <p className="mt-1 text-[13px] font-semibold text-white sm:text-sm">Product engineering · Practice session</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[10px] font-medium text-[#D6DBE8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8B78F1]" />
                Illustrative product scene
              </span>
            </div>

            <div className="grid gap-3 lg:grid-cols-[1.35fr_0.85fr]">
              <div className="relative min-h-[245px] overflow-hidden rounded-[13px] border border-white/10 bg-[#202944] sm:min-h-[340px]">
                <div className="grid h-full min-h-[245px] grid-cols-2 gap-1.5 p-1.5 sm:min-h-[340px] sm:gap-2 sm:p-2">
                  <div className="relative min-h-[230px] overflow-hidden rounded-[9px] bg-[#303B58] sm:min-h-[324px]">
                    <Image src={portraitA} alt="Illustrative interviewer portrait" fill unoptimized sizes="(max-width: 700px) 45vw, 520px" className="object-cover object-center" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080D20]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/65">Interviewer</p>
                      <p className="mt-0.5 text-[12px] font-semibold text-white">Alex Morgan</p>
                    </div>
                    <motion.div
                      animate={reduceMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute right-3 top-3 h-2 w-2 rounded-full bg-[#83D8B0] shadow-[0_0_0_5px_rgba(131,216,176,0.16)]"
                    />
                  </div>
                  <div className="relative min-h-[230px] overflow-hidden rounded-[9px] bg-[#303B58] sm:min-h-[324px]">
                    <Image src={portraitB} alt="Illustrative candidate portrait" fill unoptimized sizes="(max-width: 700px) 45vw, 520px" className="object-cover object-center" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080D20]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/65">Candidate</p>
                      <p className="mt-0.5 text-[12px] font-semibold text-white">Your next opportunity</p>
                    </div>
                    <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white backdrop-blur">
                      <Video className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-[#11182D]/90 px-4 py-2.5 text-white shadow-xl backdrop-blur">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10"><Mic className="h-3.5 w-3.5" /></span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10"><Video className="h-3.5 w-3.5" /></span>
                  <span className="h-7 w-px bg-white/15" />
                  <span className="text-[9px] font-semibold tracking-wide text-white/75">CALL PREVIEW</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="rounded-[13px] border border-white/10 bg-[#19223D] p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#BEB4FF]"><AudioLines className="h-3.5 w-3.5" /> Conversation signal</span>
                    <span className="text-[9px] text-[#AAB2C6]">Preview</span>
                  </div>
                  <div className="mt-4 flex h-10 items-center gap-1">
                    {Array.from({ length: 28 }, (_, i) => (
                      <motion.span key={i} className="flex-1 rounded-full bg-[#9C89FF]" animate={reduceMotion ? undefined : { height: [7 + (i % 5) * 3, 12 + ((i * 3) % 7) * 3, 8 + (i % 4) * 4] }} transition={{ duration: 1.1 + (i % 4) * 0.18, repeat: Infinity, repeatType: 'mirror', delay: i * 0.025, ease: 'easeInOut' }} />
                    ))}
                  </div>
                  <p className="mt-3 text-[11px] leading-5 text-[#D7DCEC]">A question is being explored. Your own notes and evidence stay close to the conversation.</p>
                </div>

                <div className="rounded-[13px] border border-white/10 bg-white p-4 shadow-[0_14px_35px_rgba(0,0,0,0.16)] sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B4FE0]"><MessageSquareText className="h-3.5 w-3.5" /> Question context</span>
                    <span className="rounded-full bg-[#F1EEFF] px-2 py-1 text-[9px] font-semibold text-[#6548D7]">Behavioural</span>
                  </div>
                  <p className="mt-3 text-[13px] font-semibold leading-5 text-[#17213D]">“Tell me about a time you solved a difficult problem with a team.”</p>
                  <div className="mt-4 border-t border-[#ECEEF4] pt-3">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#929AAF]">Your preparation notes</p>
                    <div className="mt-2 space-y-2">
                      {['Situation and context', 'Your specific contribution', 'Outcome and what changed'].map((line) => (
                        <div key={line} className="flex items-center gap-2 text-[10px] text-[#59647D]"><Check className="h-3 w-3 text-[#2A9B72]" />{line}</div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-[11px] border border-[#8B78F1]/25 bg-[#211C43] px-3 py-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#B9AAFF]" />
                  <p className="text-[9px] leading-4 text-[#D9D4F4]">Illustration only · no real call is being captured.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, x: -24, y: 16, rotate: -3 }}
        whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, delay: 0.2 }}
        className="absolute -left-3 top-[18%] z-20 hidden rounded-2xl border border-[#E5E1F6] bg-white/95 p-3.5 shadow-[0_18px_48px_rgba(25,25,65,0.14)] backdrop-blur sm:block lg:-left-8"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1EEFF] text-[#6548D7]"><FileText className="h-4 w-4" /></span>
          <span><span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#929AAF]">Your context</span><span className="mt-0.5 block text-[11px] font-semibold text-[#202B49]">CV + project notes</span></span>
          <Check className="ml-1 h-4 w-4 text-[#269A70]" />
        </div>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, x: 24, y: 16, rotate: 3 }}
        whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, delay: 0.34 }}
        className="absolute -right-2 bottom-[13%] z-20 hidden max-w-[230px] rounded-2xl border border-[#E5E1F6] bg-white/95 p-3.5 shadow-[0_18px_48px_rgba(25,25,65,0.14)] backdrop-blur lg:block"
      >
        <div className="flex items-center gap-2 text-[10px] font-semibold text-[#6548D7]"><Sparkles className="h-3.5 w-3.5" /> Structured guidance</div>
        <p className="mt-1.5 text-[11px] leading-5 text-[#5F6A84]">Keep your own experience at the centre of every answer.</p>
      </motion.div>

      <div className="mx-auto mt-8 flex max-w-[850px] flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-2xl border border-[#E7E7F0] bg-white/80 px-5 py-4 shadow-[0_8px_30px_rgba(20,31,67,0.035)] backdrop-blur sm:mt-10 sm:gap-x-12">
        <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#8A92A7]">Made for your desktop</span>
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#47516B]"><Image src="/brand/platforms/windows.svg" alt="" width={18} height={18} /> Windows</div>
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#47516B]"><Image src="/brand/platforms/apple.svg" alt="" width={18} height={18} /> macOS</div>
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#47516B]"><Image src="/brand/platforms/linux.svg" alt="" width={18} height={18} /> Linux</div>
      </div>
    </div>
  );
}
