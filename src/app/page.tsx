'use client';

import { HeroSection } from '@/features/hobbies/components/hero-section';
import { HobbyGrid } from '@/features/hobbies/components/hobby-grid';
import { HOBBIES } from '@/features/hobbies/constants/hobbies';

export default function HomePage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-6 sm:px-8 md:px-10 xl:px-20">
      <HeroSection />
      <section className="pb-16">
        <HobbyGrid hobbies={HOBBIES} />
      </section>
    </div>
  );
}
