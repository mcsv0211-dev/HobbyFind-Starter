'use client';

import Image from 'next/image';
import type { Hobby } from '../constants/hobbies';

type Props = {
  hobby: Hobby;
};

export function HobbyCard({ hobby }: Props) {
  return (
    <div className="flex flex-col gap-3 group cursor-default active:scale-95 transition-transform duration-200">
      <div className="aspect-square rounded-2xl overflow-hidden bg-surface relative">
        <Image
          src={hobby.thumbnail}
          alt={hobby.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
        />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-main font-semibold text-base leading-snug">{hobby.name}</span>
        <span className="text-muted-foreground text-sm">{hobby.description}</span>
      </div>
    </div>
  );
}
