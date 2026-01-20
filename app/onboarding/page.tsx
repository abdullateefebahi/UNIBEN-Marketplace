"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { X, Heart, CheckCircle } from "lucide-react";
import { createClient } from "@/utilities/supabase/client";

export default function OnboardingPage() {
    const router = useRouter();
    const [supabase] = useState(() => createClient());
    const [userInterests, setUserInterests] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);

    const categories = ["Electronics", "Textbooks", "Hostel Gear", "Accessories", "Services"];

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setUserId(user.id);
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('interests')
                    .eq('id', user.id)
                    .single();

                if (profile?.interests) {
                    setUserInterests(profile.interests);
                }
            } else {
                router.push('/signin');
            }
            setLoading(false);
        };
        checkUser();
    }, [supabase, router]);

    const toggleInterest = (category: string) => {
        if (userInterests.includes(category)) {
            setUserInterests(userInterests.filter(c => c !== category));
        } else {
            setUserInterests([...userInterests, category]);
        }
    };

    const handleComplete = async () => {
        if (!userId) return;

        try {
            const { error } = await supabase
                .from('profiles')
                .update({
                    interests: userInterests,
                    has_onboarded: true
                })
                .eq('id', userId);

            if (error) throw error;
            router.push('/');
        } catch (error) {
            console.error("Error saving preferences:", error);
        }
    };

    if (loading) return <div className="flex h-screen items-center justify-center bg-white dark:bg-black text-black dark:text-white">Loading...</div>;

    return (
        <div className="flex min-h-screen flex-col bg-white px-6 py-8 dark:bg-black">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-[#9f1239]">Welcome!</h1>
                    <p className="text-gray-500 dark:text-gray-400">Tell us what you're looking for.</p>
                </div>
                <button
                    onClick={handleComplete}
                    className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 dark:bg-neutral-900 dark:text-gray-400"
                >
                    <X className="h-6 w-6" />
                </button>
            </div>

            <div className="flex-1">
                <div className="mb-6 flex items-center gap-2">
                    <Heart className="h-5 w-5 text-[#9f1239]" />
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Select Interests</h2>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => toggleInterest(cat)}
                            className={`flex items-center justify-center rounded-xl border p-4 text-sm font-medium transition-all ${userInterests.includes(cat)
                                    ? "border-[#9f1239] bg-[#9f1239] text-white shadow-md"
                                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-gray-300 dark:hover:border-neutral-700"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <button
                onClick={handleComplete}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#9f1239] py-4 font-bold text-white shadow-lg transition-transform active:scale-[0.98]"
            >
                Start Exploring
            </button>
        </div>
    );
}
