"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Trash2, ShoppingBag } from "lucide-react";
import Header from "../components/Header";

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
}

export default function CartPage() {
    const [cartItems, setCartItems] = useState<Product[]>([]);

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem('cart_items') || '[]');
        setCartItems(items);
    }, []);

    const removeFromCart = (id: string) => {
        const newItems = cartItems.filter(item => item.id !== id);
        setCartItems(newItems);
        localStorage.setItem('cart_items', JSON.stringify(newItems));
        window.dispatchEvent(new Event('cart-updated'));
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
    };

    const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

    return (
        <div className="flex min-h-screen flex-col bg-gray-50 pb-20">
            <Header />

            <main className="flex-1 px-4 py-6">
                <div className="flex items-center gap-2 mb-6">
                    <Link href="/" className="rounded-full bg-white p-2 shadow-sm text-gray-700">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <h2 className="text-xl font-bold text-[#691b31]">My Cart ({cartItems.length})</h2>
                </div>

                {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                        <ShoppingBag className="h-16 w-16 mb-4 opacity-20" />
                        <p>Your cart is empty.</p>
                        <Link href="/" className="mt-4 font-bold text-[#691b31] hover:underline">
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 rounded-xl bg-white p-3 shadow-sm border border-gray-100">
                                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                    {item.image_url ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={item.image_url} alt={item.title} className="h-full w-full object-cover" />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">No Image</div>
                                    )}
                                </div>
                                <div className="flex flex-1 flex-col justify-between">
                                    <div>
                                        <h3 className="font-bold text-gray-900 line-clamp-1">{item.title}</h3>
                                        <span className="text-xs text-gray-500">{item.category}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold text-[#691b31]">{formatPrice(item.price)}</span>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <div className="mt-8 rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <span className="font-bold text-gray-700">Total</span>
                                <span className="text-xl font-bold text-[#691b31]">{formatPrice(totalPrice)}</span>
                            </div>
                            <button className="w-full rounded-xl bg-[#691b31] py-4 font-bold text-white shadow-lg active:scale-[0.98] transition-transform">
                                Checkout
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
