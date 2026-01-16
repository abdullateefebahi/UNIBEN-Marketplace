"use client";

import { useEffect, useState } from "react";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import ProductCard from "./components/ProductCard";
import BottomNav from "./components/BottomNav";
import { createClient } from "@/utilities/supabase/client";

interface Product {
  id: string; // uuid
  title: string;
  price: number;
  location: string;
  category: string;
  image_url: string;
  hall?: string;
}

export default function Home() {
  const supabase = createClient();
  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Ugbowo", "Ekehuan", "Ekosodin", "BDPA"];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let query = supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        // Filter by location if not "All" (assuming location maps to these categories for now, 
        // or we might need a separate location filter vs category logic)
        // For now, let's treat the category tabs on home as 'Campus' locations based on the names provided.
        if (activeCategory !== 'All') {
          // Basic text search on location column for the campus name
          query = query.ilike('location', `%${activeCategory}%`);
        }

        const { data, error } = await query;

        if (error) throw error;

        if (data) {
          setProducts(data);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [activeCategory, supabase]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
  };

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

        {loading ? (
          <div className="flex justify-center py-10">
            <span className="text-gray-400">Loading deals...</span>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <span className="text-gray-500">No products found for {activeCategory}</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                price={formatPrice(product.price)}
                location={product.location} // Or combine with hall: `${product.location} ${product.hall ? `(${product.hall})` : ''}`
                category={product.category}
                imageUrl={product.image_url}
              />
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
