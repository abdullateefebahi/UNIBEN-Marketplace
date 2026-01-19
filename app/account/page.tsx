"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utilities/supabase/client";
import { useRouter } from "next/navigation";
import ProfileView from "../components/ProfileView";
import BottomNav from "../components/BottomNav";

interface UserProfile {
    full_name: string | null;
    email: string | null;
    campus: string | null;
    student_id: string | null;
    avatar_url: string | null;
}

export default function AccountPage() {
    const [supabase] = useState(() => createClient());
    const router = useRouter();
    const [isSignedIn, setIsSignedIn] = useState(false);
    const [profile, setProfile] = useState<UserProfile | null>(null);

    useEffect(() => {
        let isMounted = true;

        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();

            if (!isMounted) return;

            if (user) {
                setIsSignedIn(true);

                // Fetch profile data from public table
                const { data, error } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', user.id)
                    .single();

                if (!isMounted) return;

                if (data) {
                    setProfile(data as UserProfile);
                }
            } else {
                setIsSignedIn(false);
                setProfile(null);
            }
        };

        getUser();

        return () => {
            isMounted = false;
        };
    }, [supabase]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setIsSignedIn(false);
        setProfile(null);
        router.push("/signin"); // Optional: redirect to signin or just stay as guest
        router.refresh();
    };

    const handleAvatarUpload = async (file: File) => {
        if (!profile || !isSignedIn) return;

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            // 1. Upload to Storage
            const fileExt = file.name.split('.').pop();
            const filePath = `${user.id}/${Date.now()}.${fileExt}`;

            const { error: uploadError } = await supabase.storage
                .from('avatar_url')
                .upload(filePath, file);

            if (uploadError) {
                throw uploadError;
            }

            // 2. Get Public URL
            const { data: { publicUrl } } = supabase.storage
                .from('avatar_url')
                .getPublicUrl(filePath);

            // 3. Update Database
            const { error: updateError } = await supabase
                .from('profiles')
                .update({ avatar_url: publicUrl })
                .eq('id', user.id);

            if (updateError) {
                throw updateError;
            }

            // 4. Update Local State
            setProfile(prev => prev ? { ...prev, avatar_url: publicUrl } : null);
            alert('Avatar updated successfully!');

        } catch (error: any) {
            alert('Error updating avatar: ' + error.message);
        }
    };

    return (
        <>
            <ProfileView
                isSignedIn={isSignedIn}
                profile={profile}
                onLogout={handleLogout}
                onAvatarUpload={handleAvatarUpload}
            />
            <BottomNav />
        </>
    );
}
