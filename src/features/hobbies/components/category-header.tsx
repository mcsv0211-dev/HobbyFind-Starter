'use client';

import { motion } from 'framer-motion';
import { CATEGORY_LABEL } from '../constants/hobbies';
import type { Category } from '../constants/hobbies';

const CATEGORY_ICON: Record<Category, string> = {
  physical: '🏃',
  intellectual: '🧠',
  artistic: '🎨',
};

const FADE_UP_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const STAGGER_CONTAINER = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

type Props = {
  category: Category;
  description: string;
};

export function CategoryHeader({ category, description }: Props) {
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
        <span>{CATEGORY_ICON[category]}</span>
        {CATEGORY_LABEL[category]}
      </motion.div>

      <motion.h1
        className="text-3xl md:text-5xl font-bold text-main tracking-tight leading-tight"
        variants={FADE_UP_VARIANTS}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {CATEGORY_LABEL[category]} 취미
      </motion.h1>

      <motion.p
        className="mt-4 text-lg text-muted-foreground max-w-lg leading-relaxed"
        variants={FADE_UP_VARIANTS}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {description}
      </motion.p>
    </motion.section>
  );
}
