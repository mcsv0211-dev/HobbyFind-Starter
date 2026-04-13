'use client';

import type { Hobby } from '../constants/hobbies';
import { HobbyCard } from './hobby-card';

type Props = {
  hobbies: Hobby[];
};

export function HobbyGrid({ hobbies }: Props) {
  if (hobbies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
        <p className="text-4xl">🔍</p>
        <p className="text-main font-semibold text-lg">취미를 찾을 수 없습니다</p>
        <p className="text-muted-foreground text-sm">해당 카테고리에 등록된 취미가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 xl:gap-8">
      {hobbies.map((hobby) => (
        <HobbyCard key={hobby.id} hobby={hobby} />
      ))}
    </div>
  );
}
