'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/category/physical', label: '운동형' },
  { href: '/category/intellectual', label: '지능형' },
  { href: '/category/artistic', label: '예술형' },
] as const;

export function TopBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-screen-2xl mx-auto flex justify-between items-center px-6 sm:px-8 md:px-10 xl:px-20 py-4">
        <Link href="/" className="text-primary font-bold text-2xl tracking-tight">
          HobbyFind
        </Link>
        <nav className="flex items-center gap-6">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  isActive
                    ? 'text-main font-semibold border-b-2 border-main pb-0.5'
                    : 'text-muted-foreground hover:text-main'
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
