"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/utilities/supabase/client";
import { ShoppingCart } from "lucide-react";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import ProductCard from "./components/ProductCard";
import BottomNav from "./components/BottomNav";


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
  const [supabase] = useState(() => createClient());
  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Ugbowo", "Ekehuan", "Ekosodin", "BDPA"];

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      setLoading(true);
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

        if (!isMounted) return;

        if (error) throw error;

        if (data) {
          setProducts(data);
        }
      } catch (error) {
        if (isMounted) console.error("Error fetching products:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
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
      </main>

      <Link href="/cart" className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#691b31] text-white shadow-xl hover:bg-[#5a172a] transition-all active:scale-95">
        <ShoppingCart className="h-6 w-6" />
      </Link>
      <BottomNav />
    </div>
  );
}
