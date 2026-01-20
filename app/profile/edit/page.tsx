"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Heart } from "lucide-react";
import { createClient } from "@/utilities/supabase/client";

export default function EditProfilePage() {
    const router = useRouter();
    const [supabase] = useState(() => createClient());
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);

    // Form States
    const [fullName, setFullName] = useState("");
    const [campus, setCampus] = useState("Ugbowo");
    const [studentId, setStudentId] = useState(""); // This is School ID from signup?
    const [phoneNumber, setPhoneNumber] = useState("");
    const [matricNumber, setMatricNumber] = useState("");
    const [userInterests, setUserInterests] = useState<string[]>([]);

    const categories = ["Electronics", "Textbooks", "Hostel Gear", "Accessories", "Services"];

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setUserId(user.id);
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', user.id)
                    .single();

                if (profile) {
                    setFullName(profile.full_name || "");
                    setCampus(profile.campus || "Ugbowo");
                    setStudentId(profile.student_id || "");
                    setPhoneNumber(profile.phone_number || "");
                    setMatricNumber(profile.matric_number || "");
                    setUserInterests(profile.interests || []);
                }
            } else {
                router.push('/signin');
            }
            setLoading(false);
        };
        fetchProfile();
    }, [supabase, router]);

    const toggleInterest = (category: string) => {
        if (userInterests.includes(category)) {
            setUserInterests(userInterests.filter(c => c !== category));
        } else {
            setUserInterests([...userInterests, category]);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userId) return;
        setSaving(true);

        try {
            const { error } = await supabase
                .from('profiles')
                .update({
                    full_name: fullName,
                    campus,
                    phone_number: phoneNumber,
                    matric_number: matricNumber,
                    interests: userInterests
                })
                .eq('id', userId);

            if (error) throw error;
            router.push('/preferences');
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Failed to update profile.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="flex h-screen items-center justify-center bg-white dark:bg-black text-black dark:text-white">Loading...</div>;

    return (
        <div className="flex min-h-screen flex-col bg-white text-gray-900 dark:bg-black dark:text-white">
            <header className="sticky top-0 z-50 flex items-center justify-between bg-white border-b border-gray-100 px-4 py-4 shadow-sm dark:bg-black dark:border-gray-800">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => router.back()}
                        className="rounded-full p-2 bg-gray-50 text-[#be123c] hover:bg-gray-100 active:scale-95 transition-all dark:bg-neutral-900 dark:hover:bg-neutral-800"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <h1 className="text-xl font-bold tracking-wide text-[#be123c]">Edit Profile</h1>
                </div>

                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center justify-center rounded-lg bg-[#be123c] px-4 py-2 text-xs font-bold text-white shadow-sm transition-transform active:scale-[0.98] disabled:opacity-70"
                >
                    {saving ? "..." : "Save"}
                </button>
            </header>

            <main className="flex-1 px-4 py-6">
                <form onSubmit={handleSave} className="space-y-6">

                    {/* Basic Info */}
                    <div className="space-y-4">
                        <h2 className="text-sm font-bold text-gray-900 dark:text-gray-300 uppercase tracking-wider">Basic Information</h2>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Full Name</label>
                            <input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Campus</label>
                            <select
                                value={campus}
                                onChange={(e) => setCampus(e.target.value)}
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                            >
                                <option value="Ugbowo">Ugbowo</option>
                                <option value="Ekehuan">Ekehuan</option>
                            </select>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Phone Number</label>
                            <input
                                type="tel"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                placeholder="080..."
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Matriculation Number</label>
                            <input
                                type="text"
                                value={matricNumber}
                                onChange={(e) => setMatricNumber(e.target.value)}
                                placeholder="ENG..."
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                            />
                            <p className="text-[10px] text-gray-500 italic">* Required to get Verified badge</p>
                        </div>

                        <div className="space-y-1 opacity-50">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Student ID (Cannot change)</label>
                            <input
                                type="text"
                                value={studentId}
                                disabled
                                className="w-full rounded-lg border border-gray-200 bg-gray-100 p-3 text-sm outline-none dark:bg-neutral-800 dark:border-neutral-800 dark:text-gray-400"
                            />
                        </div>
                    </div>

                    <div className="h-px bg-gray-100 dark:bg-neutral-800 my-2"></div>

                    {/* Product Interests */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Heart className="h-4 w-4 text-[#be123c]" />
                            <h2 className="text-sm font-bold text-gray-900 dark:text-gray-300 uppercase tracking-wider">Product Interests</h2>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => toggleInterest(cat)}
                                    className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${userInterests.includes(cat)
                                        ? "bg-[#be123c] text-white border-[#be123c]"
                                        : "bg-white text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-neutral-800 dark:text-gray-300 dark:border-neutral-700 dark:hover:bg-neutral-700"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">We use this to show you "Fresh Deals" you'll love.</p>
                    </div>

                    {/* Fixed Bottom Save Button */}
                    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 dark:bg-black dark:border-neutral-800 z-10">
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#be123c] py-4 font-bold text-white shadow-lg transition-transform active:scale-[0.98] disabled:opacity-70"
                        >
                            <Save className="h-5 w-5" />
                            {saving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                    <div className="h-32"></div> {/* Spacer for fixed button */}
                </form>
            </main>
        </div>
    );
}
