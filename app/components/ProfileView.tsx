
import { useState, useRef } from 'react';
import { Mail, Clock, Settings, LogOut, User, X, Camera } from 'lucide-react';
import Link from 'next/link';

interface UserProfile {
    full_name: string | null;
    email: string | null;
    campus: string | null;
    student_id: string | null;
    avatar_url: string | null;
}

interface ProfileViewProps {
    isSignedIn: boolean;
    profile: UserProfile | null;
    onSignIn?: () => void;
    onLogout: () => void;
    onAvatarUpload?: (file: File) => Promise<void>;
}

export default function ProfileView({ isSignedIn, profile, onLogout, onAvatarUpload }: ProfileViewProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Placeholder images for active listings
    const listings = [1, 2, 3, 4, 5, 6, 7, 8];

    const hasAvatar = isSignedIn && profile?.avatar_url;

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && onAvatarUpload) {
            await onAvatarUpload(file);
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-gray-50 pb-20 dark:bg-black">
            {/* Header Section */}
            <div className="relative flex h-64 flex-col items-center justify-center bg-gradient-to-r from-[#be123c] to-[#881337] text-white">
                {!isSignedIn && (
                    <div className="absolute right-4 top-4">
                        <Link
                            href="/signin"
                            className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#be123c] shadow-md transition-colors hover:bg-gray-100"
                        >
                            Sign In
                        </Link>
                    </div>
                )}

                {isSignedIn && (
                    <div className="absolute right-4 top-4">
                        <button
                            onClick={onLogout}
                            className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#be123c] shadow-md transition-colors hover:bg-gray-100"
                        >
                            Sign Out
                        </button>
                    </div>
                )}

                <div className="flex flex-col items-center gap-3">
                    <div className="relative">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="relative h-24 w-24 rounded-full border-4 border-yellow-400 bg-gray-200 shadow-xl overflow-hidden transition-transform hover:scale-105 active:scale-95 flex items-center justify-center dark:bg-neutral-800"
                        >
                            {hasAvatar ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={profile.avatar_url!}
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <User className="h-12 w-12 text-gray-400" />
                            )}
                        </button>

                        {/* Edit Avatar Button */}
                        {isSignedIn && (
                            <>
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#be123c] shadow-lg transition-transform hover:scale-110 active:scale-95 z-20"
                                    title="Change Profile Picture"
                                >
                                    <Camera className="h-4 w-4" />
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </>
                        )}

                        {/* Online Status (Moved slightly left to avoid overlap) */}
                        {isSignedIn && <div className="absolute bottom-1 right-8 h-4 w-4 rounded-full bg-green-500 border-2 border-white pointer-events-none z-10"></div>}
                    </div>

                    <div className="text-center">
                        <h1 className="text-xl font-bold">{isSignedIn && profile?.full_name ? profile.full_name : "Guest User"}</h1>
                        <p className="text-sm font-light opacity-80">{isSignedIn && profile?.email ? profile.email : "Welcome to UniMart"}</p>
                        {isSignedIn && profile?.campus && (
                            <span className="mt-1 inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                                {profile.campus} Campus
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Avatar Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 animate-in fade-in duration-200">
                    <button
                        onClick={() => setIsModalOpen(false)}
                        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                    >
                        <X className="h-6 w-6" />
                    </button>

                    <div className="relative overflow-hidden rounded-full bg-white p-1">
                        <div className="h-64 w-64 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                            {hasAvatar ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={profile.avatar_url!}
                                    alt="Profile Full"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <User className="h-32 w-32 text-gray-400" />
                            )}
                        </div>
                    </div>

                    {/* Close on background click */}
                    <div className="absolute inset-0 -z-10" onClick={() => setIsModalOpen(false)}></div>
                </div>
            )}

            {/* Menu Card */}
            <div className="relative z-10 mx-6 -mt-10 rounded-xl bg-white px-2 py-2 shadow-sm dark:bg-neutral-900">
                <button className="flex w-full items-center gap-4 border-b border-gray-100 p-4 transition-colors hover:bg-gray-50 dark:border-neutral-800 dark:hover:bg-neutral-800">
                    <div className="relative">
                        <Mail className="h-5 w-5 text-gray-600" />
                        {isSignedIn && <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 text-[8px] text-white">3</span>}
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Inbox {isSignedIn ? "(3)" : ""}</span>
                </button>

                <button className="flex w-full items-center gap-4 border-b border-gray-100 p-4 transition-colors hover:bg-gray-50 dark:border-neutral-800 dark:hover:bg-neutral-800">
                    <Clock className="h-5 w-5 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Transaction History</span>
                </button>

                <Link href="/preferences" className="flex w-full items-center gap-4 p-4 transition-colors hover:bg-gray-50 dark:hover:bg-neutral-800">
                    <Settings className="h-5 w-5 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Preferences</span>
                </Link>
            </div>

            {/* Active Listings */}
            <div className="mt-6 px-6">
                <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">My Active Listings</h3>
                <div className="grid grid-cols-4 gap-2">
                    {listings.map((item) => (
                        <div key={item} className="aspect-square w-full overflow-hidden rounded-md bg-gray-200">
                            <div className={`h-full w-full ${item % 2 === 0 ? 'bg-zinc-300 dark:bg-zinc-700' : 'bg-zinc-400 dark:bg-zinc-800'}`}></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Logout Button */}

        </div>
    );
}
