"use client";

import { Home, Search, MessageSquare, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-gray-200 bg-white px-6 py-2 pb-6 sm:pb-2">
            <Link href="/" className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-[#691b31]' : 'text-[#691b31] hover:text-[#691b31]'}`}>
                <Home className={`h-6 w-6 ${isActive('/') ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-medium">Home</span>
            </Link>

            <Link href="/search" className={`flex flex-col items-center gap-1 ${isActive('/search') ? 'text-[#691b31]' : 'text-[#691b31] hover:text-[#691b31]'}`}>
                <Search className={`h-6 w-6 ${isActive('/search') ? 'stroke-[3px]' : ''}`} />
                <span className="text-[10px] font-medium">Search</span>
            </Link>

            <div className="relative -top-5">
                <Link href="/sell">
                    <button className="flex h-14 w-14 flex-col items-center justify-center rounded-full bg-[#691b31] text-white shadow-lg ring-4 ring-white">
                        <span className="text-sm font-bold">Sell</span>
                    </button>
                </Link>
            </div>

            <button className="flex flex-col items-center gap-1 text-[#691b31] hover:text-[#691b31]">
                <MessageSquare className="h-6 w-6" />
                <span className="text-[10px] font-medium">Chats</span>
            </button>

            <Link href="/account" className={`flex flex-col items-center gap-1 ${isActive('/account') ? 'text-[#691b31]' : 'text-[#691b31] hover:text-[#691b31]'}`}>
                <User className={`h-6 w-6 ${isActive('/account') ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-medium">Account</span>
            </Link>
        </div>
    );
}
