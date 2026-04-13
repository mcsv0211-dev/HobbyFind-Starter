'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="max-w-screen-2xl mx-auto px-6 sm:px-8 md:px-10 xl:px-20">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6">
        <p className="text-8xl font-bold text-primary">404</p>
        <h1 className="text-2xl md:text-3xl font-bold text-main tracking-tight">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="text-muted-foreground max-w-sm leading-relaxed">
          요청하신 페이지가 존재하지 않거나 이동되었습니다.
          <br />
          주소를 다시 확인하거나 홈으로 돌아가세요.
        </p>
        <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-xl px-6">
          <Link href="/">홈으로 돌아가기</Link>
        </Button>
      </div>
    </div>
  );
}
