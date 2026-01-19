"use client";

import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Settings,
    User,
    Sun,
    CheckCircle,
    Info,
    ShieldQuestion
} from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function PreferencesPage() {
    const router = useRouter();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // Prevent hydration mismatch
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const isDarkMode = theme === 'dark';

    return (
        <div className="flex min-h-screen flex-col bg-white text-gray-900 dark:bg-black dark:text-white">
            {/* Top Navigation Bar */}
            <div className="sticky top-0 z-50 flex items-center bg-white border-b border-gray-100 px-4 py-4 shadow-sm dark:bg-black dark:border-gray-800">
                <button
                    onClick={() => router.push('/account')}
                    className="mr-4 rounded-full p-2 bg-gray-50 text-[#be123c] hover:bg-gray-100 active:scale-95 transition-all dark:bg-neutral-900 dark:hover:bg-neutral-800"
                >
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <h1 className="text-xl font-bold tracking-wide text-[#be123c]">Preferences</h1>
            </div>

            <main className="flex-1 px-4 py-6">
                <div className="space-y-4">

                    {/* Add/Edit Profile Info */}
                    <button className="flex w-full items-center gap-4 rounded-xl bg-gray-50 p-4 shadow-sm border border-gray-100 transition-transform active:scale-[0.99] dark:bg-neutral-900 dark:border-gray-800">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 dark:bg-neutral-800 dark:text-gray-300">
                            <User className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">Add/Edit Profile Info</span>
                    </button>

                    {/* Theme Toggle */}
                    <div className="flex w-full items-center justify-between rounded-xl bg-gray-50 p-4 shadow-sm border border-gray-100 dark:bg-neutral-900 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 dark:bg-neutral-800 dark:text-gray-300">
                                <Sun className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">Theme</span>
                        </div>

                        {/* Toggle Switch */}
                        <button
                            onClick={() => setTheme(isDarkMode ? 'light' : 'dark')}
                            className={`relative h-7 w-12 rounded-full transition-colors duration-300 ${isDarkMode ? "bg-[#be123c]" : "bg-gray-300"
                                }`}
                        >
                            <span
                                className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white transition-transform duration-300 ${isDarkMode ? "translate-x-5" : "translate-x-0"
                                    }`}
                            />
                        </button>
                    </div>

                    {/* Get Verified */}
                    <button className="flex w-full items-center justify-between rounded-xl bg-gray-50 p-4 shadow-sm border border-gray-100 transition-transform active:scale-[0.99] dark:bg-neutral-900 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 dark:bg-neutral-800 dark:text-gray-300">
                                <CheckCircle className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">Get Verified (UNIBEN.edu)</span>
                        </div>
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500 text-white">
                            <CheckCircle className="h-4 w-4" />
                        </div>
                    </button>

                    {/* About Us */}
                    <button className="flex w-full items-center gap-4 rounded-xl bg-gray-50 p-4 shadow-sm border border-gray-100 transition-transform active:scale-[0.99] dark:bg-neutral-900 dark:border-gray-800">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 dark:bg-neutral-800 dark:text-gray-300">
                            <Info className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">About Us</span>
                    </button>

                    {/* Privacy Policy */}
                    <button className="flex w-full items-center gap-4 rounded-xl bg-gray-50 p-4 shadow-sm border border-gray-100 transition-transform active:scale-[0.99] dark:bg-neutral-900 dark:border-gray-800">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 dark:bg-neutral-800 dark:text-gray-300">
                            <ShieldQuestion className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">Privacy Policy</span>
                    </button>

                </div>
            </main>
        </div>
    );
}
