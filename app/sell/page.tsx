"use client";

import { useEffect, useState, useRef } from "react";
import React from 'react';
import { useRouter } from "next/navigation";
import { Camera } from "lucide-react";

import BottomNav from "../components/BottomNav";
import { createClient } from "@/utilities/supabase/client";

export default function SellPage() {
    const [supabase] = useState(() => createClient());
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [userFullName, setUserFullName] = useState<string | null>(null);
    const [userId, setUserId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    // Form States
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("1");
    const [category, setCategory] = useState("Electronics");
    const [location, setLocation] = useState("Ugbowo");
    const [hall, setHall] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const categories = [
        "Electronics",
        "Textbooks",
        "Hostel Gear",
        "Accessories",
        "Services"
    ];

    useEffect(() => {
        let isMounted = true;

        const fetchUser = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();

                if (!isMounted) return;

                if (user) {
                    setUserId(user.id);
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('full_name')
                        .eq('id', user.id)
                        .single();

                    if (!isMounted) return;

                    if (profile) {
                        setUserFullName(profile.full_name);
                    }
                }
            } catch (error) {
                if (isMounted) console.error("Error fetching user:", error);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchUser();

        return () => {
            isMounted = false;
        };
    }, [supabase]);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handlePostItem = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!userId) {
            alert("You must be signed in to post authentication.");
            return;
        }

        setUploading(true);

        try {
            let imageUrl = null;

            // 1. Upload Image if exists
            if (imageFile) {
                const fileExt = imageFile.name.split('.').pop();
                const filePath = `${userId}/${Date.now()}.${fileExt}`;

                const { error: uploadError } = await supabase.storage
                    .from('product_images')
                    .upload(filePath, imageFile);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('product_images')
                    .getPublicUrl(filePath);

                imageUrl = publicUrl;
            }

            // 2. Insert into Database
            const { error: insertError } = await supabase
                .from('products')
                .insert({
                    seller_id: userId,
                    title,
                    description,
                    price: parseFloat(price.replace(/,/g, '')), // Basic cleaning
                    stock: parseInt(stock) || 1,
                    category,
                    location,
                    hall,
                    image_url: imageUrl
                });

            if (insertError) throw insertError;

            alert("Item posted successfully!");
            router.push('/'); // Redirect to home
            router.refresh();

        } catch (error: any) {
            console.error("Error posting item:", error);
            alert("Error posting item: " + error.message);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-white pb-20 dark:bg-black">
            {/* Custom Header for Sell Page */}
            <header className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-100 bg-white px-4 py-4 shadow-sm dark:bg-black dark:border-neutral-800">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Sell Your Item</h1>
            </header>

            <main className="flex-1 px-4 py-6">

                {userFullName && (
                    <div className="mb-4 text-sm text-gray-600">
                        Selling as: <span className="font-semibold text-gray-900 dark:text-white">{userFullName}</span>
                    </div>
                )}

                <form onSubmit={handlePostItem} className="space-y-5">
                    {/* Title */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-900 dark:text-gray-300">Product Title</label>
                        <input
                            type="text"
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Sharp Casio Calculator"
                            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                        />
                    </div>

                    {/* Description & Price & Stock row */}
                    <div className="flex gap-3">
                        <div className="flex-[2] space-y-1">
                            <label className="text-xs font-bold text-gray-900 dark:text-gray-300">Description</label>
                            <input
                                type="text"
                                required
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Briefly describe..."
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                            />
                        </div>
                        <div className="flex-1 space-y-1">
                            <label className="text-xs font-bold text-gray-900 dark:text-gray-300">Price (₦)</label>
                            <input
                                type="number"
                                required
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="0.00"
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                            />
                        </div>
                        <div className="flex-1 space-y-1">
                            <label className="text-xs font-bold text-gray-900 dark:text-gray-300">Stock</label>
                            <input
                                type="number"
                                required
                                min="1"
                                value={stock}
                                onChange={(e) => setStock(e.target.value)}
                                placeholder="Qty"
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                            />
                        </div>
                    </div>

                    {/* Categories Dropdown */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-900 dark:text-gray-300">Category</label>
                        <div className="relative">
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full appearance-none rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white hover:border-[#be123c] transition-colors [&>option:checked]:bg-[#be123c] [&>option:checked]:text-white"
                            >
                                {categories.map((cat) => (
                                    <option key={cat} value={cat} className="bg-white text-gray-900 dark:bg-neutral-900 dark:text-white">{cat}</option>
                                ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-400">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                            </div>
                        </div>
                    </div>

                    {/* Upload Photos */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-gray-900 dark:text-gray-300">Upload Photos</label>
                            <span className="text-xs text-[#9f1239] font-medium">More...</span>
                        </div>
                        <input
                            type="file"
                            accept="image/*"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                        />
                        <button
                            type="button"
                            onClick={handleUploadClick}
                            className={`flex h-32 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-white text-gray-400 hover:border-[#9f1239] hover:text-[#9f1239] relative overflow-hidden dark:bg-neutral-900 dark:border-neutral-700`}
                        >
                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                            ) : (
                                <>
                                    <Camera className="h-8 w-8 mb-2" />
                                    <span className="text-xs">Tap to add photo</span>
                                </>
                            )}
                        </button>
                    </div>

                    {/* Location & Hall */}
                    <div className="space-y-2">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-900 dark:text-gray-300">Location</label>
                                <input
                                    type="text"
                                    required
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-900 dark:text-gray-300">Hall</label>
                                <input
                                    type="text"
                                    value={hall}
                                    onChange={(e) => setHall(e.target.value)}
                                    placeholder="e.g Hall 3"
                                    className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239] dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={uploading}
                        className="mt-4 w-full rounded-xl bg-[#9f1239] py-4 text-center font-bold text-white shadow-lg transition-transform active:scale-[0.98] disabled:opacity-50"
                    >
                        {uploading ? "Selling..." : "Sell Item"}
                    </button>

                </form>
            </main>

            <BottomNav />
        </div>
    );
}
