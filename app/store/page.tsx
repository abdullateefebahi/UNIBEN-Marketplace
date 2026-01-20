"use client";

import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import Link from 'next/link';
import { Search } from 'lucide-react';

export default function StorePage() {
    return (
        <div className="flex min-h-screen flex-col bg-gray-50 pb-20 dark:bg-black">
            <Header />
            <main className="flex-1 flex flex-col items-center justify-center p-4 text-center">
                <div className="mb-4 rounded-full bg-[#9f1239]/10 p-4 dark:bg-[#9f1239]/20">
                    <Search className="h-8 w-8 text-[#9f1239] dark:text-[#fb7185]" />
                </div>
                <h2 className="text-2xl font-bold text-[#9f1239] mb-2 dark:text-[#fb7185]">Store</h2>
                <p className="text-gray-500 mb-6 max-w-xs dark:text-gray-400">Browse our complete collection of campus items using the search page.</p>
                <Link href="/search" className="rounded-full bg-[#9f1239] px-8 py-3 font-bold text-white shadow-lg hover:bg-[#5a172a] transition-colors">
                    Search Products
                </Link>
            </main>
            <BottomNav />
        </div>
    );
}
