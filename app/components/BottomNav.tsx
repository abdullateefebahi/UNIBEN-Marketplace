"use client";

import { Home, Search, MessageSquare, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-gray-200 bg-white px-6 py-2 pb-6 sm:pb-2 dark:bg-black dark:border-neutral-800">
            <Link href="/" className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-[#be123c]' : 'text-[#be123c] hover:text-[#be123c]'}`}>
                <Home className={`h-6 w-6 ${isActive('/') ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-medium">Home</span>
            </Link>

            <Link href="/search" className={`flex flex-col items-center gap-1 ${isActive('/search') ? 'text-[#be123c]' : 'text-[#be123c] hover:text-[#be123c]'}`}>
                <Search className={`h-6 w-6 ${isActive('/search') ? 'stroke-[3px]' : ''}`} />
                <span className="text-[10px] font-medium">Search</span>
            </Link>

            <div className="relative -top-5">
                <Link href="/sell">
                    <button className="flex h-14 w-14 flex-col items-center justify-center rounded-full bg-gradient-to-r from-[#be123c] to-[#881337] text-white shadow-lg ring-4 ring-white active:scale-95 transition-transform dark:ring-black">
                        <span className="text-sm font-bold">Sell</span>
                    </button>
                </Link>
            </div>

            <Link href="/store" className={`flex flex-col items-center gap-1 ${isActive('/store') ? 'text-[#be123c]' : 'text-[#be123c] hover:text-[#be123c]'}`}>
                <div className="h-6 w-6">
                    {/* Store icon not always standard, using ShoppingBag as proxy or generic store icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={isActive('/store') ? 'fill-current' : ''}><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" /><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" /><path d="M2 7h20" /><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 2 10V7" /></svg>
                </div>
                <span className="text-[10px] font-medium">Store</span>
            </Link>

            <Link href="/account" className={`flex flex-col items-center gap-1 ${isActive('/account') ? 'text-[#be123c]' : 'text-[#be123c] hover:text-[#be123c]'}`}>
                <User className={`h-6 w-6 ${isActive('/account') ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-medium">Account</span>
            </Link>
        </div>
    );
}
