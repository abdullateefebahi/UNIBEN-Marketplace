"use client";

import { useState } from "react";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import ProductCard from "./components/ProductCard";
import BottomNav from "./components/BottomNav";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Ugbowo", "Ekehuan", "Ekosodin", "BDPA"];

  const products = [
    {
      id: 1,
      title: "Rechargeable Fan",
      price: "N15,500",
      location: "Hall 3, Ugbowo",
      category: "Electronics",
      imageUrl: "", // Placeholder
    },
    {
      id: 2,
      title: "Rechargeable Fan",
      price: "N15,500",
      location: "Hall 3, Ugbowo",
      category: "Electronics",
      imageUrl: "", // Placeholder
    },
    {
      id: 3,
      title: "Rechargeable Fan",
      price: "N15,500",
      location: "Hall 3, Ugbowo",
      category: "Electronics",
      imageUrl: "", // Placeholder
    },
    {
      id: 4,
      title: "Rechargeable Fan",
      price: "N15,500",
      location: "Hall 3, Ugbowo",
      category: "Electronics",
      imageUrl: "", // Placeholder
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 pb-20">
      <Header />

      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <main className="flex-1 px-4 py-4">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900">Fresh Deals</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              price={product.price}
              location={product.location}
              category={product.category}
              imageUrl={product.imageUrl}
            />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
