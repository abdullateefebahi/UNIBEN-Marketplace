"use client";

import { useState } from "react";
import { createClient } from "@/utilities/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SignIn() {
    const supabase = createClient();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            alert(error.message);
            setLoading(false);
        } else {
            router.push("/");
            router.refresh();
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 relative dark:bg-black">
            {/* Back Button */}
            <button
                onClick={() => router.back()}
                className="absolute top-6 left-6 rounded-full bg-gray-50 p-2 text-gray-600 transition-colors hover:bg-gray-100 dark:bg-neutral-900 dark:text-gray-300"
            >
                <ArrowLeft className="h-6 w-6" />
            </button>

            <div className="flex w-full max-w-sm flex-col items-center gap-8">
                {/* Header Text */}
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-[#9f1239]">
                        Welcome
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Sign in to continue to UniMart
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSignIn} className="flex w-full flex-col gap-4">
                    <div>
                        <input
                            type="email"
                            placeholder="UNIBEN Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                            required
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239]"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#9f1239] py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                        {loading ? "Signing in..." : "Continue with UNIBEN email"}
                    </button>
                </form>

                {/* Divider (Optional if we keep Google) */}
                <div className="relative flex w-full items-center justify-center">
                    <div className="absolute w-full border-t border-gray-200 dark:border-gray-800"></div>
                    <span className="relative bg-white px-2 text-xs text-gray-500 dark:bg-black dark:text-gray-400">OR</span>
                </div>

                {/* Google Button */}
                <button className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:bg-neutral-900 dark:border-neutral-800 dark:text-gray-200 dark:hover:bg-neutral-800">
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                        <path
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            fill="#4285F4"
                        />
                        <path
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            fill="#34A853"
                        />
                        <path
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.24.81-.6z"
                            fill="#FBBC05"
                        />
                        <path
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            fill="#EA4335"
                        />
                    </svg>
                    Continue with Google
                </button>

                {/* Footer */}
                <div className="text-sm text-gray-500">
                    Don&apos;t have an account?{" "}
                    <Link href="/signup" className="text-[#9f1239] hover:underline">
                        Sign up
                    </Link>
                </div>
            </div>
        </div>
    );
}
