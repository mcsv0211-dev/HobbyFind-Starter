'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 sm:px-8 md:px-10 xl:px-20">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6">
        <p className="text-6xl">⚠️</p>
        <h1 className="text-2xl md:text-3xl font-bold text-main tracking-tight">
          오류가 발생했습니다
        </h1>
        <p className="text-muted-foreground max-w-sm leading-relaxed">
          예상치 못한 문제가 발생했습니다.
          <br />
          잠시 후 다시 시도해주세요.
        </p>
        <Button
          onClick={reset}
          className="bg-primary hover:bg-primary/90 text-white rounded-xl px-6"
        >
          다시 시도
        </Button>
      </div>
    </div>
  );
}
