'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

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

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.92, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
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

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.06,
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

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.92, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      whileHover={{ y: -3, transition: { duration: 0.18 } }}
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
      {heights.map((h, i) =>
        reduceMotion ? (
          <span
            key={i}
            className="w-1.5 rounded-full bg-[#6B4FE0]/80"
            style={{ height: `${h}px` }}
          />
        ) : (
          <motion.span
            key={i}
            className="w-1.5 rounded-full bg-[#6B4FE0]/80"
            initial={{ height: h }}
            animate={{
              height: [h, Math.max(10, Math.round(h * 0.45)), Math.min(44, Math.round(h * 1.15)), h],
            }}
            transition={{
              duration: 1.6 + (i % 4) * 0.25,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.08,
            }}
          />
        ),
      )}
    </div>
  );
}
