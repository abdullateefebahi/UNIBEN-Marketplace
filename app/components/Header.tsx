"use client";

import { Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import Image from 'next/image';

export default function Header() {
  const pathname = usePathname();
  const hideSearch = pathname === '/search' || pathname === '/sell';

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-4 text-white shadow-md bg-[#691b31]">
      <Link href="/" className="flex items-center gap-2">
        <Image src="/logo-white.svg" alt="Logo" width={32} height={32} />
        <h1 className="text-2xl font-bold tracking-wide">
          UNIBEN <span className="font-light">Market</span>
        </h1>
      </Link>
      {!hideSearch && (
        <Link href="/search" className="p-2 rounded-full hover:bg-white/10 active:bg-white/20">
          <Search className="w-6 h-6" />
        </Link>
      )}
    </header>
  );
}
