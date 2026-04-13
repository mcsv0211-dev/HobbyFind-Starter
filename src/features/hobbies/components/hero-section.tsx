'use client';

import { motion } from 'framer-motion';

const FADE_UP_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const STAGGER_CONTAINER = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export function HeroSection() {
  return (
    <motion.section
      className="pt-16 pb-12 md:pt-20 md:pb-14"
      variants={STAGGER_CONTAINER}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-3 py-1.5 rounded-full mb-6"
        variants={FADE_UP_VARIANTS}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
        새로운 일상의 발견
      </motion.div>

      <motion.h1
        className="text-3xl md:text-5xl font-bold text-main tracking-tight leading-tight"
        variants={FADE_UP_VARIANTS}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        당신에게 딱 맞는 취미를
        <br />
        발견해보세요
      </motion.h1>

      <motion.p
        className="mt-4 text-lg text-muted-foreground max-w-lg leading-relaxed"
        variants={FADE_UP_VARIANTS}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        운동형, 지능형, 예술형 — 세 가지 카테고리에서
        <br className="hidden md:block" />
        나에게 맞는 취미를 골라 새로운 일상을 시작하세요.
      </motion.p>
    </motion.section>
  );
}
