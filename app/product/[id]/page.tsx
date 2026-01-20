"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/utilities/supabase/client";
import Header from "../../components/Header";
import BottomNav from "../../components/BottomNav";
import { MapPin, User, ArrowLeft, ShoppingCart, Check, ShieldCheck } from "lucide-react";

interface Product {
    id: string;
    title: string;
    price: number;
    description: string;
    location: string;
    category: string;
    image_url: string;
    hall?: string;
    seller_id: string;
    profiles?: {
        full_name: string;
    };
}

export default function ProductPage() {
    const { id } = useParams();
    const router = useRouter();
    const [supabase] = useState(() => createClient());

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [cartState, setCartState] = useState<'idle' | 'adding' | 'added'>('idle');
    const [isSignedIn, setIsSignedIn] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const checkAuth = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (isMounted) setIsSignedIn(!!user);
        };

        const fetchProduct = async () => {
            if (!id) return;

            try {
                const { data, error } = await supabase
                    .from('products')
                    .select(`
            *,
            profiles:seller_id (
              full_name
            )
          `)
                    .eq('id', id)
                    .single();

                if (!isMounted) return;

                if (error) throw error;
                setProduct(data);
            } catch (error) {
                if (isMounted) console.error("Error fetching product:", error);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        checkAuth();
        fetchProduct();

        return () => {
            isMounted = false;
        };
    }, [id, supabase]);

    const handleAddToCart = () => {
        if (!isSignedIn) {
            alert("You must be signed in to add items to your cart.");
            router.push("/signin");
            return;
        }

        setCartState('adding');

        // Save to local storage
        if (product) {
            const currentCart = JSON.parse(localStorage.getItem('cart_items') || '[]');
            const exists = currentCart.find((item: Product) => item.id === product.id);
            if (!exists) {
                currentCart.push(product);
                localStorage.setItem('cart_items', JSON.stringify(currentCart));
                // Dispatch event to update cart count elsewhere if needed
                window.dispatchEvent(new Event('cart-updated'));
            }
        }

        setTimeout(() => {
            setCartState('added');
        }, 800);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
    };

    if (loading) {
        return (
            <div className="flex min-h-screen flex-col bg-gray-50">
                <Header />
                <div className="flex flex-1 items-center justify-center">
                    <span className="text-gray-400 animate-pulse">Loading product...</span>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="flex min-h-screen flex-col bg-gray-50">
                <Header />
                <div className="flex flex-1 items-center justify-center">
                    <span className="text-gray-500">Product not found.</span>
                </div>
                <BottomNav />
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col bg-gray-50 pb-24 dark:bg-black">
            <Header />

            <main className="flex-1">
                {/* Back Button & Image Container */}
                <div className="relative bg-white dark:bg-black">
                    <button
                        onClick={() => router.back()}
                        className="absolute left-4 top-4 z-10 rounded-full bg-white/80 p-2 shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
                    >
                        <ArrowLeft className="h-6 w-6 text-gray-800" />
                    </button>

                    <div className="relative aspect-square w-full bg-gray-100">
                        {product.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={product.image_url}
                                alt={product.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-gray-400 dark:bg-neutral-800">
                                No Image Available
                            </div>
                        )}
                    </div>
                </div>

                {/* Product Details */}
                <div className="px-5 py-6">
                    <div className="mb-2 flex items-start justify-between">
                        <h1 className="text-2xl font-bold text-gray-900 leading-tight dark:text-white">{product.title}</h1>
                        <span className="shrink-0 rounded-full bg-[#9f1239]/10 px-3 py-1 text-xs font-bold text-[#9f1239]">
                            {product.category}
                        </span>
                    </div>

                    <div className="mb-6">
                        <p className="text-2xl font-bold text-[#9f1239]">{formatPrice(product.price)}</p>
                        {/* Location */}
                        <div className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
                            <MapPin className="h-4 w-4" />
                            <span>{product.location} {product.hall ? `• ${product.hall}` : ''}</span>
                        </div>
                        {/* ID */}
                        <div className="mt-1 text-xs text-gray-400">
                            ID: <span className="font-mono">{product.id}</span>
                        </div>
                    </div>

                    {/* Seller Info */}
                    <div className="mb-6 rounded-xl bg-white p-4 shadow-sm border border-gray-100 flex items-center justify-between dark:bg-neutral-900 dark:border-neutral-800">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 dark:bg-neutral-800 dark:text-gray-400">
                                <User className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">
                                    {/* The join query returns an array or object depending on relationship. 
                                  Supabase single() on parent usually returns object for relation if 1:1 or N:1 */
                                        // @ts-ignore
                                        product.profiles?.full_name || 'Unknown Seller'
                                    }
                                </p>
                                <p className="text-xs text-gray-400">Verified Student</p>
                            </div>
                        </div>
                        <ShieldCheck className="h-5 w-5 text-green-500" />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <h3 className="font-bold text-gray-900 dark:text-white">Description</h3>
                        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                            {product.description}
                        </p>
                    </div>
                </div>
            </main>

            {/* Sticky Bottom Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white px-5 py-4 pb-8 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] dark:bg-black dark:border-neutral-800">
                <div className="flex items-center gap-4">
                    <button className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-neutral-800 dark:text-gray-400 dark:hover:bg-neutral-900">
                        <User className="h-6 w-6" /> {/* Chat/Profile placeholder */}
                    </button>

                    <button
                        onClick={handleAddToCart}
                        disabled={cartState === 'added'}
                        className={`flex-1 h-12 rounded-full font-bold text-white shadow-md transition-all duration-500 ease-in-out flex items-center justify-center gap-2 overflow-hidden
                    ${cartState === 'added' ? 'bg-green-600 w-12 grow-0' : 'bg-[#9f1239] w-full'}
                `}
                    >
                        {cartState === 'idle' && (
                            <>
                                <ShoppingCart className="h-5 w-5" />
                                <span>Add to Cart</span>
                            </>
                        )}
                        {cartState === 'adding' && (
                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        )}
                        {cartState === 'added' && (
                            <Check className="h-6 w-6" />
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
