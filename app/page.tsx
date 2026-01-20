"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkOnboarding = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('has_onboarded').eq('id', user.id).single();
        // If has_onboarded is false (default) or null, redirect to onboarding.
        // We specifically check for false to avoid redirecting if it's somehow null (though default is false).
        // Actually, if it is null, treat as false.
        if (profile && profile.has_onboarded === false) {
          router.push('/onboarding');
        }
      }
    };
    checkOnboarding();
  }, [supabase, router]);

  const categories = ["All", "Electronics", "Textbooks", "Hostel Gear", "Accessories", "Services"];

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      setLoading(true);
      try {
        // 1. Get User and Interests
        const { data: { user } } = await supabase.auth.getUser();
        let userInterests: string[] = [];

        if (user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('interests')
            .eq('id', user.id)
            .single();
          if (profile?.interests) {
            userInterests = profile.interests;
          }
        }

        // 2. Build Query
        let query = supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false }); // Fetch latest first

        if (activeCategory !== 'All') {
          query = query.eq('category', activeCategory);
        } else {
          // Fetch more so we can re-sort client side
          query = query.limit(50);
        }

        const { data, error } = await query;

        if (!isMounted) return;

        if (error) throw error;

        if (data) {
          let finalProducts = data;

          // 3. Algorithm: Prioritize User Interests if "All"
          if (activeCategory === 'All' && userInterests.length > 0) {
            // Split into "Preferred" and "Others"
            const preferred = data.filter(p => userInterests.includes(p.category));
            const others = data.filter(p => !userInterests.includes(p.category));

            // Logic: Show top 4 preferred, then mix? Or just float references to top?
            // Requirement: "allows a certain number of products to be shown... depending on preference"
            // We will put all available preferred items at the top.

            // Alternatively, interleave them? 
            // For "Fresh Deals", simplistic approach: Preferred first (Fresh & Preferred), then rest (Fresh).
            // To avoid starving non-preferred fresh items, strict sorting might be too strong?
            // Let's just sort them to the top.

            finalProducts = [...preferred, ...others];
          }

          setProducts(finalProducts);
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
    <div className="flex min-h-screen flex-col bg-gray-50 pb-20 dark:bg-black">
      <Header />

      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <main className="flex-1 px-4 py-4">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Fresh Deals</h2>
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

      <Link href="/cart" className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#9f1239] text-white shadow-xl hover:bg-[#5a172a] transition-all active:scale-95">
        <ShoppingCart className="h-6 w-6" />
      </Link>
      <BottomNav />
    </div>
  );
}
