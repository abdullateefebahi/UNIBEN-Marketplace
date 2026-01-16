"use client";

import { useState } from "react";
import { Search as SearchIcon, Briefcase, BookOpen, Monitor, Wrench, Package } from "lucide-react";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";

export default function SearchPage() {
    const [campus, setCampus] = useState<string>("Ugbowo");
    const [minPrice, setMinPrice] = useState("");
    const [condition, setCondition] = useState("Used");

    const categories = [
        { name: "Hostel Gear", icon: Briefcase },
        { name: "Study Aids", icon: BookOpen },
        { name: "Electronics", icon: Monitor },
        { name: "Services", icon: Wrench },
        { name: "Used", icon: Package },
    ];

    return (
        <div className="flex min-h-screen flex-col bg-gray-50 pb-20">
            <Header />

            <main className="flex-1 px-4 py-4 space-y-6">
                {/* Search Input */}
                <div className="relative">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#691b31]" />
                    <input
                        type="text"
                        placeholder="Search for products..."
                        className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-[#691b31] focus:ring-1 focus:ring-[#691b31] shadow-sm placeholder:text-gray-500"
                    />
                </div>

                {/* Campus Filter */}
                <div className="space-y-3">
                    <h3 className="font-bold text-gray-900">Campus</h3>
                    <div className="flex gap-3">
                        {["Ugbowo", "Ekehuan", "Ekosodin", "BDPA"].map((c) => (
                            <button
                                key={c}
                                onClick={() => setCampus(c)}
                                className={`flex-1 rounded-lg border py-3 text-sm font-medium shadow-sm transition-colors ${campus === c
                                    ? "bg-[#691b31] border-[#691b31] text-white"
                                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                                    }`}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Category Filter */}
                <div className="space-y-3">
                    <h3 className="font-bold text-gray-900">Category</h3>
                    <div className="grid grid-cols-3 gap-2">
                        {categories.map((cat, idx) => (
                            <button
                                key={idx}
                                className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white py-2 px-1 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 active:bg-gray-100"
                            >
                                <cat.icon className="h-3.5 w-3.5" />
                                <span className="truncate">{cat.name}</span>
                            </button>
                        ))}
                        <button className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white py-2 px-1 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 active:bg-gray-100">
                            <Package className="h-3.5 w-3.5" />
                            <span className="truncate">Services</span>
                        </button>
                    </div>
                </div>

                {/* Price Range & Condition */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-gray-900">Price Range</h3>
                        <span className="text-sm text-gray-500">Max: Fairly Used</span>
                    </div>
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <input
                                type="number"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                placeholder="Min Price (₦)"
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-900 outline-none focus:border-[#691b31] focus:ring-1 focus:ring-[#691b31] shadow-sm"
                            />
                        </div>
                        <div className="flex-1">
                            <select
                                value={condition}
                                onChange={(e) => setCondition(e.target.value)}
                                className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-900 outline-none focus:border-[#691b31] focus:ring-1 focus:ring-[#691b31] shadow-sm appearance-none"
                            >
                                <option value="Used">Used</option>
                                <option value="New">New</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex items-center justify-between gap-4 pt-4">
                    <button className="flex-1 rounded-full bg-[#691b31] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#691b31]/20 hover:bg-[#5a172a] active:scale-[0.98] transition-all">
                        Apply Filters
                    </button>
                    <button
                        onClick={() => {
                            setCampus("Ugbowo");
                            setMinPrice("");
                            setCondition("Used");
                        }}
                        className="flex-1 rounded-full border-none py-3.5 text-sm font-bold text-[#691b31] hover:bg-red-50 transition-colors"
                    >
                        Clear Filters
                    </button>
                </div>
            </main>

            <BottomNav />
        </div>
    );
}
