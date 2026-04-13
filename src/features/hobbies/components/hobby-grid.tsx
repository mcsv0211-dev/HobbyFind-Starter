'use client';

import type { Hobby } from '../constants/hobbies';
import { HobbyCard } from './hobby-card';

type Props = {
  hobbies: Hobby[];
};

export function HobbyGrid({ hobbies }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 xl:gap-8">
      {hobbies.map((hobby) => (
        <HobbyCard key={hobby.id} hobby={hobby} />
      ))}
    </div>
  );
}
