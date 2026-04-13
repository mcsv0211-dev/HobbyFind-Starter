'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import { CategoryHeader } from '@/features/hobbies/components/category-header';
import { HobbyGrid } from '@/features/hobbies/components/hobby-grid';
import { CATEGORY_META, HOBBIES, type Category } from '@/features/hobbies/constants/hobbies';

const VALID_CATEGORIES = new Set<string>(['physical', 'intellectual', 'artistic']);

function isValidCategory(type: string): type is Category {
  return VALID_CATEGORIES.has(type);
}

type Props = {
  params: Promise<{ type: string }>;
};

export default function CategoryPage({ params }: Props) {
  const { type } = use(params);

  if (!isValidCategory(type)) {
    notFound();
  }

  const meta = CATEGORY_META[type];
  const hobbies = HOBBIES.filter((hobby) => hobby.category === type);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 sm:px-8 md:px-10 xl:px-20">
      <CategoryHeader category={type} description={meta.description} />
      <section className="pb-16">
        <HobbyGrid hobbies={hobbies} />
      </section>
    </div>
  );
}
