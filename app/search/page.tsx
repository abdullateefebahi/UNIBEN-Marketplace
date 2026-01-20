"use client";

import { useState } from "react";
import { Search as SearchIcon, Briefcase, BookOpen, Monitor, Wrench, Package } from "lucide-react";
import Link from "next/link";
import BottomNav from "../components/BottomNav";
import { createClient } from "@/utilities/supabase/client";

import ProductCard from "../components/ProductCard";

interface Product {
    id: string;
    title: string;
    price: number;
    description: string;
    location: string;
    category: string;
    image_url: string;
    hall?: string;
}

export default function SearchPage() {
    const [supabase] = useState(() => createClient());
    const [searchQuery, setSearchQuery] = useState("");
    const [campus, setCampus] = useState<string>("Ugbowo");
    const [minPrice, setMinPrice] = useState("");
    const [condition, setCondition] = useState("Used");
    const [results, setResults] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const categories = [
        { name: "Hostel Gear", icon: Briefcase },
        { name: "Study Aids", icon: BookOpen },
        { name: "Electronics", icon: Monitor },
        { name: "Services", icon: Wrench },
        { name: "Used", icon: Package },
    ];

    const handleSearch = async () => {
        setLoading(true);
        setHasSearched(true);
        setResults([]);

        try {
            let query = supabase.from('products').select('*');

            if (searchQuery) {
                // Check if query is a UUID to search by ID, otherwise search title/description.
                // Supabase doesn't support simplistic OR with different types easily in one builder line without raw filter or carefully constructed `or`.
                // We'll use `.or()` syntax: `id.eq.val,title.ilike.%val%`
                // But `id` must be uuid type. If searchQuery is not UUID, `product_id.eq` might fail depending on postgres strictness if cast fails.
                // Safer approach: Text search on columns. For ID search, users usually paste exact ID.

                const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(searchQuery);

                if (isUuid) {
                    query = query.eq('id', searchQuery);
                } else {
                    query = query.ilike('title', `%${searchQuery}%`);
                }
            }

            // Apply Filters (client side or server side? Server side better)
            if (campus) {
                query = query.ilike('location', `%${campus}%`);
            }
            if (minPrice) {
                query = query.gte('price', parseFloat(minPrice));
            }
            // Condition isn't in DB yet, ignoring for now or assuming description search? 
            // query = query.ilike('description', `%${condition}%`); 

            const { data, error } = await query;
            if (error) throw error;
            if (data) setResults(data);

        } catch (error) {
            console.error("Search error:", error);
        } finally {
            setLoading(false);
        }
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
    };

    return (
        <div className="flex min-h-screen flex-col bg-gray-50 pb-20 dark:bg-black">
            <header className="sticky top-0 z-50 flex items-center px-4 py-4 bg-gray-50 dark:bg-black">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Search items and Sellers</h1>
            </header>

            <main className="flex-1 px-4 py-4 space-y-6">
                {/* Search Input */}
                <div className="relative">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9f1239]" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by name or product ID..."
                        className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239] shadow-sm placeholder:text-gray-500 dark:bg-neutral-900 dark:border-neutral-800 dark:text-white dark:placeholder:text-gray-400"
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                </div>

                {/* Campus Filter */}
                <div className="space-y-3">
                    <h3 className="font-bold text-gray-900 dark:text-white">Campus</h3>
                    <div className="flex gap-3 overflow-x-auto pb-1">
                        {["Ugbowo", "Ekehuan", "Ekosodin", "BDPA"].map((c) => (
                            <button
                                key={c}
                                onClick={() => setCampus(c)}
                                className={`flex-1 min-w-[80px] rounded-lg border py-3 text-sm font-medium shadow-sm transition-colors ${campus === c
                                    ? "bg-[#9f1239] border-[#9f1239] text-white"
                                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50 dark:bg-neutral-900 dark:border-neutral-800 dark:text-gray-200 dark:hover:bg-neutral-800"
                                    }`}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Category Filter */}
                <div className="space-y-3">
                    <h3 className="font-bold text-gray-900 dark:text-white">Category</h3>
                    <div className="grid grid-cols-3 gap-2">
                        {categories.map((cat, idx) => (
                            <button
                                key={idx}
                                className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white py-2 px-1 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 active:bg-gray-100 dark:bg-neutral-900 dark:border-neutral-800 dark:text-gray-200 dark:hover:bg-neutral-800"
                            >
                                <cat.icon className="h-3.5 w-3.5" />
                                <span className="truncate">{cat.name}</span>
                            </button>
                        ))}
                        <button className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white py-2 px-1 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 active:bg-gray-100 dark:bg-neutral-900 dark:border-neutral-800 dark:text-gray-200 dark:hover:bg-neutral-800">
                            <Package className="h-3.5 w-3.5" />
                            <span className="truncate">Services</span>
                        </button>
                    </div>
                </div>

                {/* Price Range & Condition */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-gray-900 dark:text-white">Price Range</h3>
                        <span className="text-sm text-gray-500">Max: Fairly Used</span>
                    </div>
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <input
                                type="number"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                placeholder="Min Price (₦)"
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-900 outline-none focus:border-[#9f1239] focus:ring-1 focus:ring-[#9f1239] shadow-sm dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
                            />
                        </div>
                        <div className="flex-1">
                            <select
                                value={condition}
                                onChange={(e) => setCondition(e.target.value)}
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-900 outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c] shadow-sm appearance-none dark:bg-neutral-900 dark:border-neutral-800 dark:text-white hover:border-[#be123c] transition-colors [&>option:checked]:bg-[#be123c] [&>option:checked]:text-white"
                            >
                                <option value="Used" className="bg-white text-gray-900 dark:bg-neutral-900 dark:text-white">Used</option>
                                <option value="New" className="bg-white text-gray-900 dark:bg-neutral-900 dark:text-white">New</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex items-center justify-between gap-4 pt-4">
                    <button
                        onClick={handleSearch}
                        className="flex-1 rounded-full bg-[#9f1239] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#9f1239]/20 hover:bg-[#5a172a] active:scale-[0.98] transition-all"
                    >
                        {loading ? 'Searching...' : 'Apply Filters'}
                    </button>
                    <button
                        onClick={() => {
                            setCampus("Ugbowo");
                            setMinPrice("");
                            setCondition("Used");
                            setSearchQuery("");
                            setResults([]);
                            setHasSearched(false);
                        }}
                        className="flex-1 rounded-full border-none py-3.5 text-sm font-bold text-[#9f1239] hover:bg-red-50 transition-colors"
                    >
                        Clear Filters
                    </button>
                </div>

                {/* Results Section */}
                {hasSearched && (
                    <div className="mt-8">
                        <h3 className="mb-4 font-bold text-gray-900 dark:text-white">Search Results ({results.length})</h3>
                        {results.length === 0 ? (
                            <div className="text-center text-gray-500 py-10">No products found fitting your criteria.</div>
                        ) : (
                            <div className="grid grid-cols-2 gap-4">
                                {results.map((product) => (
                                    <Link key={product.id} href={`/product/${product.id}`}>
                                        <ProductCard
                                            title={product.title}
                                            price={formatPrice(product.price)}
                                            location={product.location}
                                            category={product.category}
                                            imageUrl={product.image_url}
                                        />
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </main>

            <BottomNav />
        </div>
    );
}
