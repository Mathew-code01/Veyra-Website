'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// These primitives deliberately render the same DOM on the server and the
// client. `useReducedMotion` only changes the *transition* (which is never
// serialized into markup), never the element tree, so hydration stays stable
// while reduced-motion users still skip the movement.

export function ScrollReveal({
  children,
  delay = 0,
  className = '',
  y = 14,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0.92, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduceMotion ? 0 : 0.06,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.92, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduceMotion ? 0 : 0.38,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      whileHover={
        reduceMotion ? undefined : { y: -3, transition: { duration: 0.18 } }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedWaveform() {
  const reduceMotion = useReducedMotion();
  const heights = [16, 28, 14, 38, 22, 42, 18, 32, 20, 36, 16];

  return (
    <div aria-hidden="true" className="flex items-end gap-1 pt-1">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="w-1.5 rounded-full bg-[#6B4FE0]/80"
          initial={{ height: h }}
          animate={{
            height: reduceMotion
              ? h
              : [
                  h,
                  Math.max(10, Math.round(h * 0.45)),
                  Math.min(44, Math.round(h * 1.15)),
                  h,
                ],
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 1.6 + (i % 4) * 0.25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.08,
                }
          }
        />
      ))}
    </div>
  );
}
