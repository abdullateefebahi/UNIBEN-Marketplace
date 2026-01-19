'use client'
import { useState } from 'react'
import { createClient } from '@/utilities/supabase/client'
import Link from 'next/link'
import { MapPin } from 'lucide-react'

export default function SignUpPage() {
    const supabase = createClient()
    const [formState, setFormState] = useState({
        email: '',
        password: '',
        fullName: '',
        schoolID: '',
        campus: '',
    })

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();

        // Destructure state values so we can use shorthand property names
        const { email, password, fullName, schoolID, campus } = formState;

        // Validation Logic
        if (!email.toLowerCase().endsWith('uniben.edu')) {
            alert('Please use your official UNIBEN email address (ending in uniben.edu)');
            return;
        }

        if (password.length < 8) {
            alert('Password must be at least 8 characters long');
            return;
        }

        if (!schoolID.startsWith('B')) {
            alert('School ID must start with a capital "B" (e.g., B123456)');
            return;
        }

        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                // This 'data' object saves custom user fields to the 'raw_user_meta_data' column in Supabase
                data: {
                    full_name: fullName,
                    student_id: schoolID,
                    campus: campus,
                },
            },
        });

        if (error) {
            alert("Error: " + error.message);
        } else {
            alert("Success! Please check your UNIBEN email to verify your account.");
        }
    };



    return (
        <div className="flex min-h-screen flex-col bg-gray-50">
            {/* Header */}
            <div className="flex h-16 items-center justify-center bg-[#9f1239] px-4 text-white shadow-md">
                <h1 className="text-xl font-bold">UNIBEN <span className="font-light">Market</span></h1>
            </div>

            <div className="flex flex-1 flex-col items-center px-6 pt-8">
                <h2 className="mb-8 text-xl font-bold text-gray-900">Create Your Account</h2>

                <form onSubmit={handleSignUp} className="w-full max-w-sm space-y-4">
                    <div>
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239]"
                            onChange={(e) => setFormState(prev => ({ ...prev, fullName: e.target.value }))}
                            required
                        />
                    </div>

                    <div>
                        <input
                            type="email"
                            placeholder="UNIBEN Email"
                            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239]"
                            onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                            required
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="School ID"
                            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239]"
                            onChange={(e) => setFormState(prev => ({ ...prev, schoolID: e.target.value }))}
                            required
                        />
                    </div>

                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239]"
                            onChange={(e) => setFormState(prev => ({ ...prev, password: e.target.value }))}
                            required
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs text-gray-500 ml-1">Campus</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <select
                                onChange={(e) => setFormState(prev => ({ ...prev, campus: e.target.value }))}
                                className="w-full appearance-none rounded-lg border border-gray-200 bg-white p-3 pl-10 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239]"
                                value={formState.campus}
                            >
                                <option value="Ugbowo">Ugbowo</option>
                                <option value="Ekehuan">Ekehuan</option>
                                <option value="BDPA">BDPA</option>
                                <option value="Ekosodin">Ekosodin</option>
                            </select>
                            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                                <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button type="submit" className="w-full rounded-full bg-[#9f1239] py-3 text-sm font-bold text-white shadow-md transition-transform active:scale-[0.98]">
                            Create Account
                        </button>
                    </div>

                    <div className="mt-6 text-center text-sm text-gray-500">
                        Already have a account?{" "}
                        <Link href="/signin" className="font-semibold text-gray-900 hover:underline">
                            Log In
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
