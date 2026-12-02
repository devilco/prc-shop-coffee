"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, ShoppingCart, X, CreditCard, Coffee, Bean, CupSoda } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import NumberFlow from "@number-flow/react";

interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
    color: string;
}

interface CartItem extends Product {
    quantity: number;
}

interface InteractiveCheckoutProps {
    products?: Product[];
    onCheckout?: (total: number) => void;
}

const defaultProducts: Product[] = [
    {
        id: "1",
        name: "Ethiopian Yirgacheffe",
        price: 24.99,
        category: "Single Origin",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2070&auto=format&fit=crop",
        color: "Light Roast",
    },
    {
        id: "2",
        name: "Midnight Espresso Blend",
        price: 19.99,
        category: "Signature Blend",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1974&auto=format&fit=crop",
        color: "Dark Roast",
    },
    {
        id: "3",
        name: "Cold Brew Reserve",
        price: 22.50,
        category: "Specialty",
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=1974&auto=format&fit=crop",
        color: "Medium Roast",
    },
];

function InteractiveCheckout({
    products = defaultProducts,
    onCheckout,
}: InteractiveCheckoutProps) {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (product: Product) => {
        setCart((currentCart) => {
            const existingItem = currentCart.find(
                (item) => item.id === product.id
            );
            if (existingItem) {
                return currentCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...currentCart, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: string) => {
        setCart((currentCart) =>
            currentCart.filter((item) => item.id !== productId)
        );
    };

    const updateQuantity = (productId: string, delta: number) => {
        setCart((currentCart) =>
            currentCart
                .map((item) => {
                    if (item.id === productId) {
                        return { ...item, quantity: item.quantity + delta };
                    }
                    return item;
                })
                .filter((item) => item.quantity > 0)
        );
    };

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="w-full max-w-5xl mx-auto py-12 px-6">
            <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-1 space-y-4">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-white mb-2">Our Premium Blends</h2>
                        <p className="text-stone-400">Select from our curated collection of artisan roasted coffee.</p>
                    </div>
                    {products.map((product) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            className={cn(
                                "group",
                                "p-5 rounded-3xl",
                                "bg-stone-900/40 backdrop-blur-sm",
                                "border border-stone-800",
                                "hover:border-amber-500/30",
                                "transition-all duration-300"
                            )}
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div
                                        className={cn(
                                            "relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0",
                                            "bg-stone-800",
                                            "transition-transform duration-300",
                                            "group-hover:scale-105"
                                        )}
                                    >
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="object-cover h-full w-full"
                                            referrerPolicy="no-referrer"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 mb-1">
                                            <h3 className="text-base sm:text-lg font-semibold text-white truncate">
                                                {product.name}
                                            </h3>
                                            <span className="px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider rounded-full bg-amber-950/40 border border-amber-900/30 text-amber-400 whitespace-nowrap">
                                                {product.category}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs sm:text-sm text-stone-400">
                                            <span className="text-amber-500 font-bold">${product.price.toFixed(2)}</span>
                                            <span className="text-stone-700">•</span>
                                            <span className="flex items-center gap-1"><Bean className="size-3" /> {product.color}</span>
                                        </div>
                                    </div>
                                </div>
                                <Button
                                    size="sm"
                                    onClick={() => addToCart(product)}
                                    className="w-full sm:w-auto gap-2 bg-amber-600 hover:bg-amber-700 text-white rounded-full px-6 h-10 sm:h-11"
                                >
                                    <Plus className="w-4 h-4" />
                                    <span className="whitespace-nowrap">Add to Cart</span>
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className={cn(
                        "w-full lg:w-96 flex flex-col",
                        "p-6 rounded-[2.5rem]",
                        "bg-stone-900/80 backdrop-blur-xl",
                        "border border-stone-800",
                        "sticky top-24",
                        "max-h-[calc(100vh-8rem)]"
                    )}
                >
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-xl bg-amber-600/20 border border-amber-600/30 flex items-center justify-center text-amber-500">
                                <ShoppingCart className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold text-white">
                                Your Cart
                            </h2>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-stone-800 text-stone-400 text-xs font-bold">
                            {totalItems} Items
                        </span>
                    </div>

                    <motion.div
                        className={cn(
                            "flex-1 overflow-y-auto",
                            "min-h-0",
                            "-mx-2 px-2",
                            "space-y-4 custom-scrollbar"
                        )}
                    >
                        <AnimatePresence initial={false} mode="popLayout">
                            {cart.length === 0 ? (
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="py-12 text-center"
                                >
                                    <Coffee className="size-12 text-stone-700 mx-auto mb-4 opacity-20" />
                                    <p className="text-stone-500 text-sm italic">Your cart is empty. Time for a refill?</p>
                                </motion.div>
                            ) : (
                                cart.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.96 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        transition={{
                                            opacity: { duration: 0.2 },
                                            layout: { duration: 0.2 },
                                        }}
                                        className={cn(
                                            "flex items-center gap-4",
                                            "p-3 rounded-2xl",
                                            "bg-stone-800/40 border border-stone-800/50",
                                        )}
                                    >
                                        <div className="size-12 rounded-lg overflow-hidden flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-sm font-semibold text-white truncate">
                                                    {item.name}
                                                </span>
                                                <motion.button
                                                    whileHover={{ scale: 1.1, color: '#ef4444' }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="p-2.5 rounded-md text-stone-500 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                                                    aria-label={`Remove ${item.name} from cart`}
                                                >
                                                    <X className="w-4 h-4" />
                                                </motion.button>
                                            </div>
                                            <div className="flex items-center justify-between mt-2">
                                                <div className="flex items-center gap-1 bg-stone-950/50 rounded-xl">
                                                    <motion.button
                                                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-stone-400 hover:text-white transition-colors"
                                                        aria-label={`Decrease ${item.name} quantity`}
                                                    >
                                                        <Minus className="w-3.5 h-3.5" />
                                                    </motion.button>
                                                    <motion.span
                                                        layout
                                                        className="text-sm font-bold text-white w-6 text-center select-none"
                                                    >
                                                        {item.quantity}
                                                    </motion.span>
                                                    <motion.button
                                                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-stone-400 hover:text-white transition-colors"
                                                        aria-label={`Increase ${item.name} quantity`}
                                                    >
                                                        <Plus className="w-3.5 h-3.5" />
                                                    </motion.button>
                                                </div>
                                                <motion.span
                                                    layout
                                                    className="text-sm font-bold text-amber-500"
                                                >
                                                    $
                                                    {(
                                                        item.price * item.quantity
                                                    ).toFixed(2)}
                                                </motion.span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </AnimatePresence>
                    </motion.div>
                    
                    <motion.div
                        layout
                        className={cn(
                            "pt-6 mt-6",
                            "border-t border-stone-800",
                        )}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <span className="text-stone-400 font-medium">
                                Total Amount
                            </span>
                            <motion.span
                                layout
                                className="text-2xl font-bold text-white"
                            >
                                $<NumberFlow value={totalPrice} />
                            </motion.span>
                        </div>
                        <Button 
                            onClick={() => onCheckout?.(totalPrice)}
                            className="w-full h-14 gap-3 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl text-lg font-bold shadow-lg shadow-amber-900/20"
                        >
                            <CreditCard className="w-5 h-5" />
                            Checkout Now
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}

export { InteractiveCheckout, type Product }
