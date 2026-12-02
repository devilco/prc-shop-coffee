/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { HeroSection } from "@/src/components/blocks/hero-section";
import { SubscriptionSection } from "@/src/components/blocks/subscription-section";
import { LocationSection } from "@/src/components/blocks/location-section";
import { ContactSection } from "@/src/components/blocks/contact-section";
import { SignInPage, Testimonial } from "@/src/components/ui/sign-in";
import { InteractiveCheckout } from "@/src/components/ui/interactive-checkout";
import SignupForm from "@/src/components/ui/login-signup";
import { ProfileCard } from "@/src/components/ui/profile-card";
import { OrderState } from "@/src/components/ui/order-state";
import CheckoutForm from "@/src/components/ui/checkout-form";
import { NotificationContainer } from "@/src/components/ui/notification";
import { PremiumTestimonials } from "@/src/components/ui/premium-testimonials";
import { PremiumFooter } from "@/src/components/scrollytelling/PremiumFooter";
import { products, Product } from "@/src/data/products";
import { Package, Truck, ShoppingCart, CheckCircle, Clock, ArrowLeft, Coffee, Bean, ShieldAlert, Star, ChevronRight } from "lucide-react";

// Helper: attach session token to all API requests
function apiFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const token = localStorage.getItem('prc_session_token');
  return fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'x-session-token': token } : {}),
      ...(options.headers || {}),
    },
  });
}

const sampleTestimonials: Testimonial[] = [
  {
    avatarSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    name: "Sarah Chen",
    handle: "@sarah.example",
    text: "PRC Shop is my go-to for morning brews. The quality is unmatched!"
  },
  {
    avatarSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    name: "Marcus Johnson",
    handle: "@marcus.example",
    text: "The subscription service is a lifesaver. Fresh beans delivered right to my door."
  },
  {
    avatarSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    name: "David Martinez",
    handle: "@david.example",
    text: "Best coffee I've had in years. The roasting process really brings out the flavor."
  },
];

const demoOrderStates = [
  {
    status: "Order Placed",
    icon: <ShoppingCart className="h-4 w-4" />,
    description: "Your order has been placed",
    isActive: true,
  },
  {
    status: "Processing",
    icon: <Clock className="h-4 w-4" />,
    description: "We're processing your order",
    isActive: true,
  },
  {
    status: "Packed",
    icon: <Package className="h-4 w-4" />,
    description: "Your order has been packed",
    isActive: false,
  },
  {
    status: "Shipped",
    icon: <Truck className="h-4 w-4" />,
    description: "Your order is on the way",
    isActive: false,
  },
  {
    status: "Delivered",
    icon: <CheckCircle className="h-4 w-4" />,
    description: "Your order has been delivered",
    isActive: false,
  },
];

export default function App() {
  const [view, setView] = useState<'home' | 'signin' | 'signup' | 'profile' | 'terms' | 'checkout'>('home');
  const [user, setUser] = useState<any>(null);
  const [checkoutTotal, setCheckoutTotal] = useState(0);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [currentProductIndex] = useState(0); // kept for data reference only
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);

  const handleAddToCart = (product: Product, qty: number) => {
    setCart(prev => {
      const existing = prev.find(c => c.product.id === product.id);
      if (existing) {
        return prev.map(c => c.product.id === product.id ? { ...c, qty: c.qty + qty } : c);
      }
      return [...prev, { product, qty }];
    });
    addNotification('success', 'Added to Cart', `${qty}× ${product.name} added to your cart.`);
  };

  const cartTotal = cart.reduce((sum, c) => sum + parseFloat(c.product.buyNowSection.price.replace('$', '')) * c.qty, 0);

  const addNotification = (type: 'success' | 'error' | 'info' | 'warning', title: string, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setNotifications(prev => [...prev, { id, type, title, message }]);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('prc_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed && parsed.email) {
          setUser(parsed);
        }
      } catch (e) {
        console.error("Failed to parse user", e);
      }
    }
  }, []);

  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    if (user?.id) {
      apiFetch(`/api/orders/${user.id}`)
        .then(res => res.json())
        .then(data => Array.isArray(data) ? setOrders(data) : setOrders([]))
        .catch(err => console.error("Failed to fetch orders", err));
    }
  }, [user]);

  // Real-time order status simulation — uses a ref to avoid stale closure re-triggering
  const pollingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Clear any existing timer before setting a new one
    if (pollingRef.current) {
      clearTimeout(pollingRef.current);
      pollingRef.current = null;
    }

    const latestOrder = orders[0];
    if (!latestOrder || !user?.id) return;

    const statusCycle = ["Order Placed", "Processing", "Packed", "Shipped", "Delivered"];
    const currentIndex = statusCycle.indexOf(latestOrder.status);

    // Only schedule next step if not yet at final status
    if (currentIndex === -1 || currentIndex >= statusCycle.length - 1) return;

    pollingRef.current = setTimeout(async () => {
      const nextStatus = statusCycle[currentIndex + 1];
      try {
        const res = await apiFetch(`/api/orders/${latestOrder.id}/status`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: nextStatus }),
        });

        if (res.ok) {
          const ordersRes = await apiFetch(`/api/orders/${user.id}`);
          const ordersData = await ordersRes.json();
          if (Array.isArray(ordersData)) {
            setOrders(ordersData);
            addNotification('info', 'Order Update', `Your order #${latestOrder.order_number} is now: ${nextStatus}`);
          }
        }
      } catch (err) {
        console.error("Failed to update order status", err);
      }
    }, 5000);

    return () => {
      if (pollingRef.current) {
        clearTimeout(pollingRef.current);
        pollingRef.current = null;
      }
    };
  }, [orders, user]);

  // Redirect if already logged in
  useEffect(() => {
    if (user && (view === 'signin' || view === 'signup')) {
      setView('home');
    }
  }, [user, view]);

  const [authLoading, setAuthLoading] = useState(false);

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthLoading(true);
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        const userData = await response.json();
        const { token, ...safeUser } = userData;
        if (token) localStorage.setItem('prc_session_token', token);
        localStorage.setItem('prc_user', JSON.stringify(safeUser));
        setUser(safeUser);
        setView('profile');
        addNotification('success', 'Welcome Back', `Successfully signed in as ${safeUser.name}`);
      } else {
        const err = await response.json();
        addNotification('error', 'Login Failed', err.error || "Please check your credentials");
      }
    } catch (error) {
      addNotification('error', 'Error', "An error occurred during login");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignup = async (data: any) => {
    setAuthLoading(true);
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        const userData = await response.json();
        const { token, ...safeUser } = userData;
        if (token) localStorage.setItem('prc_session_token', token);
        localStorage.setItem('prc_user', JSON.stringify(safeUser));
        setUser(safeUser);
        setView('profile');
        addNotification('success', 'Account Created', `Welcome to PRC Shop, ${data.firstName}!`);
      } else {
        const err = await response.json();
        addNotification('error', 'Signup Failed', err.error || "Could not create account");
      }
    } catch (error) {
      addNotification('error', 'Error', "An error occurred during signup");
    } finally {
      setAuthLoading(false);
    }
  };

  const handlePlaceOrder = async (details: any) => {
    if (!user) {
      addNotification('warning', 'Authentication Required', "Please login to place an order");
      setView('signin');
      return;
    }

    try {
      const response = await apiFetch("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          userId: user.id,
          items: details.items || "Artisan Blend Selection",
          total: details.total.toString()
        }),
      });

      if (response.ok) {
        const data = await response.json();
        addNotification('success', 'Order Placed', `Order ${data.orderNumber} has been successfully placed!`);
        // Refresh orders
        const ordersRes = await apiFetch(`/api/orders/${user.id}`);
        const ordersData = await ordersRes.json();
        if (Array.isArray(ordersData)) setOrders(ordersData);
        setView('profile');
      } else {
        const err = await response.json();
        addNotification('error', 'Order Failed', err.error || "Failed to place order. Please try again.");
      }
    } catch (error) {
      addNotification('error', 'Order Failed', "Failed to place order. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('prc_user');
    localStorage.removeItem('prc_session_token');
    setUser(null);
    setOrders([]);
    setView('home');
    addNotification('info', 'Logged Out', "You have been successfully logged out.");
  };

  const handleGoogleSignIn = () => {
    addNotification('info', 'Demo Notice', "Google Sign-In is not configured for this demo.");
  };

  const latestOrder = orders[0];
  const currentOrderStates = demoOrderStates.map((state, index) => {
    // This is a simple simulation: if it's the latest order, show progress
    if (!latestOrder) return { ...state, isActive: false };
    
    const statusMap: Record<string, number> = {
      "Order Placed": 0,
      "Processing": 1,
      "Packed": 2,
      "Shipped": 3,
      "Delivered": 4
    };
    
    const currentStatusIndex = statusMap[latestOrder.status] || 0;
    return {
      ...state,
      isActive: index <= currentStatusIndex
    };
  });

  // NotificationContainer rendered globally so it shows on every view
  const notificationPortal = (
    <NotificationContainer notifications={notifications} onClose={removeNotification} />
  );

  if (view === 'checkout') {
    return (
      <>
        {notificationPortal}
        <CheckoutForm 
          total={checkoutTotal} 
          onPlaceOrder={handlePlaceOrder}
          onBack={() => setView('home')}
        />
      </>
    );
  }

  if (view === 'signin') {
    return (
      <>
        {notificationPortal}
        <SignInPage 
          heroImageSrc="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop"
          testimonials={sampleTestimonials}
          onSignIn={handleSignIn}
          onGoogleSignIn={handleGoogleSignIn}
          onBack={() => setView('home')}
          onResetSuccess={(email) => addNotification('success', 'Reset Email Sent', `Password reset instructions have been sent to ${email}`)}
          onCreateAccount={() => setView('signup')}
          isLoading={authLoading}
        />
      </>
    );
  }

  if (view === 'signup') {
    return (
      <>
        {notificationPortal}
        <SignupForm 
          onSignInClick={() => setView('signin')}
          onTermsClick={() => setView('terms')}
          onSignupSubmit={handleSignup}
          onBack={() => setView('home')}
          isLoading={authLoading}
        />
      </>
    );
  }

  if (view === 'terms') {
    return (
      <><div className="min-h-screen bg-[#0c0a09] text-stone-100 selection:bg-amber-900/30 relative overflow-x-hidden">{notificationPortal}
        <button 
          onClick={() => setView('signup')} 
          className="fixed top-4 left-4 md:top-8 md:left-8 z-50 size-10 md:size-12 flex items-center justify-center rounded-xl bg-stone-900/80 backdrop-blur-md border border-stone-800 text-stone-500 hover:text-white hover:border-amber-500/50 transition-all duration-300 group"
          title="Back to Signup"
        >
          <ArrowLeft className="size-5 md:size-6 group-hover:-translate-x-1 transition-transform" />
        </button>

        <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
          <div className="bg-stone-900/30 border border-stone-800 rounded-[2.5rem] p-8 md:p-16 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center gap-4 mb-12">
              <div className="p-4 bg-amber-600 rounded-2xl text-white shadow-lg shadow-amber-900/20">
                <Coffee className="size-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white tracking-tight">Terms & Conditions</h1>
                <p className="text-stone-500 font-medium">Last updated: May 2024</p>
              </div>
            </div>

            <div className="prose prose-invert max-w-none text-stone-400 space-y-10 leading-relaxed">
              <section className="p-8 rounded-3xl bg-amber-600/10 border border-amber-600/20 mb-12">
                <h2 className="text-xl font-bold text-amber-500 mb-3 flex items-center gap-2">
                  <ShieldAlert className="size-5" />
                  Demo & Development Disclaimer
                </h2>
                <p className="text-amber-200/70 text-sm leading-relaxed">
                  PRC Shop is currently in a development and demonstration phase. This is a demo website intended for showcase purposes only. Please use it with precautions: do not enter real sensitive data, personal financial information, or reuse passwords from other services. No actual transactions or coffee shipments will occur.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-stone-800 text-sm text-amber-500">1</span>
                  Acceptance of Terms
                </h2>
                <p>
                  By accessing and using PRC Shop, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. Our artisan coffee experience is designed for those who appreciate the finer details of the bean.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-stone-800 text-sm text-amber-500">2</span>
                  User Accounts
                </h2>
                <p>
                  To access certain features, you must create an account. You are responsible for maintaining the security of your account and for all activities that occur under your credentials. We reserve the right to suspend accounts that violate our community standards.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-stone-800 text-sm text-amber-500">3</span>
                  Privacy & Data
                </h2>
                <p>
                  Your privacy is paramount. In this demonstration environment, your data is stored locally in your browser's storage. We do not transmit your personal information to external servers. For a full production environment, we implement industry-standard encryption and security protocols.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-stone-800 text-sm text-amber-500">4</span>
                  Product Quality
                </h2>
                <p>
                  We take pride in our ethically sourced beans. Each batch is artisan roasted to perfection. If you are not satisfied with your brew, please contact our support team for a resolution that honors our commitment to quality.
                </p>
              </section>
            </div>

            <div className="mt-16 pt-8 border-t border-stone-800 flex justify-center">
              <button 
                onClick={() => setView('signup')}
                className="px-12 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl font-bold transition-all duration-300 shadow-lg shadow-amber-900/20"
              >
                I Understand and Agree
              </button>
            </div>
          </div>
        </div>
      </div></>
    );
  }

  if (view === 'profile') {
    return (
      <><div className="min-h-screen bg-[#0c0a09] text-stone-100 p-6 md:p-12 relative overflow-x-hidden">{notificationPortal}
        <button 
          onClick={() => setView('home')} 
          className="fixed top-4 left-4 md:top-8 md:left-8 z-50 size-10 md:size-12 flex items-center justify-center rounded-xl bg-stone-900/80 backdrop-blur-md border border-stone-800 text-stone-500 hover:text-white hover:border-amber-500/50 transition-all duration-300 group"
          title="Back to Shop"
        >
          <ArrowLeft className="size-5 md:size-6 group-hover:-translate-x-1 transition-transform" />
        </button>

        <div className="max-w-6xl mx-auto pt-16 md:pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <ProfileCard 
                name={user?.name || "Coffee Lover"}
                title={user?.role === 'barista' ? "Professional Barista" : user?.role === 'roaster' ? "Master Roaster" : "Passionate about artisan roasts."}
                avatarUrl={user?.avatar}
                onLogout={handleLogout}
                posts={orders.length}
              />
            </div>
            
            <div className="lg:col-span-2 space-y-12">
              <div className="bg-stone-900/30 border border-stone-800 rounded-[2rem] p-8 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-amber-600/20 rounded-2xl text-amber-500">
                    <Truck className="size-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Active Order Tracking</h2>
                    <p className="text-stone-500 text-sm">Real-time status of your latest purchase</p>
                  </div>
                </div>
                <OrderState states={currentOrderStates} />
              </div>

              <div className="bg-stone-900/30 border border-stone-800 rounded-[2rem] p-8 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-amber-600/20 rounded-2xl text-amber-500">
                    <Coffee className="size-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Order History</h2>
                    <p className="text-stone-500 text-sm">Your past coffee adventures</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {orders.length === 0 ? (
                    <div className="py-12 text-center border border-dashed border-stone-800 rounded-2xl">
                      <p className="text-stone-500 italic text-sm">No orders yet. Time to explore our blends!</p>
                    </div>
                  ) : (
                    orders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-5 rounded-2xl bg-stone-950/50 border border-stone-800 hover:border-amber-600/30 transition-colors group">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-stone-800 rounded-xl text-stone-500 group-hover:text-amber-500 transition-colors">
                            <Bean className="size-5" />
                          </div>
                          <div>
                            <p className="font-bold text-white">{order.order_number}</p>
                            <p className="text-xs text-stone-500">{order.date} • {order.items}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-amber-500">${order.total}</p>
                          <p className="text-[10px] uppercase tracking-widest font-bold text-stone-600">{order.status}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div></>
    );
  }

  return (
    <div className="bg-[#0a0705]" style={{ paddingTop: 0, marginTop: 0 }}>
      {notificationPortal}

      {/* ── Full-viewport video hero ── */}
      <HeroSection
        onLoginClick={() => setView('signin')}
        onProfileClick={() => setView('profile')}
        user={user}
        cartCount={cart.reduce((s, c) => s + c.qty, 0)}
        onCartClick={() => {
          if (cart.length === 0) {
            addNotification('info', 'Cart Empty', 'Add some blends to your cart first!');
            return;
          }
          setCheckoutTotal(cartTotal);
          setView('checkout');
        }}
      />

      {/* ── Our Blends — product cards ── */}
      <section id="shop" className="py-20 md:py-28 bg-[#0a0705]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Section header */}
          <div className="mb-14">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-amber-500 mb-3 block">Our Collection</span>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Shop Our Blends</h2>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative rounded-3xl border border-white/8 bg-white/3 overflow-hidden hover:border-white/15 transition-all duration-500"
              >
                {/* Product image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={product.detailsSection.imageUrl}
                    alt={product.detailsSection.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  {/* Price badge */}
                  <div className="absolute top-4 right-4 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl px-4 py-2">
                    <p className="text-xl font-black text-white">{product.price}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">{product.buyNowSection.unit}</p>
                  </div>
                </div>

                {/* Product info */}
                <div className="p-6">
                  {/* Feature pills */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.map((f) => (
                      <span
                        key={f}
                        className="px-2.5 py-1 rounded-full text-[10px] font-semibold border"
                        style={{
                          color: product.accentColor,
                          borderColor: `${product.themeColor}35`,
                          background: `${product.themeColor}12`,
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-black text-white mb-1 tracking-tight">{product.name}</h3>
                  <p className="text-sm mb-1" style={{ color: product.accentColor }}>{product.subName}</p>
                  <p className="text-xs text-stone-500 uppercase tracking-wider mb-5">{product.description}</p>

                  {/* Stats */}
                  <div className="flex gap-4 mb-6 pb-5 border-b border-white/5">
                    {product.stats.map((stat) => (
                      <div key={stat.label} className="text-center">
                        <p className="text-xs font-bold" style={{ color: product.themeColor }}>{stat.val}</p>
                        <p className="text-[10px] uppercase tracking-widest text-stone-600">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Add to cart */}
                  <button
                    onClick={() => handleAddToCart(product, 1)}
                    className="w-full h-11 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      background: `linear-gradient(135deg, ${product.themeColor}, ${product.accentColor})`,
                      color: '#fff',
                      boxShadow: `0 6px 24px ${product.themeColor}35`,
                    }}
                  >
                    <ShoppingCart className="size-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Checkout ── */}
      <section id="shop-grid" className="py-16 md:py-24 bg-[#0a0705]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-amber-500 mb-3 block">Quick Order</span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Build Your Collection</h2>
        </div>
        <InteractiveCheckout onCheckout={(total) => {
          setCheckoutTotal(total);
          setView('checkout');
        }} />
      </section>

      {/* ── Testimonials ── */}
      <PremiumTestimonials />

      {/* ── Subscription Plans ── */}
      <div id="subscription">
        <SubscriptionSection />
      </div>

      {/* ── Location ── */}
      <div id="locations">
        <LocationSection />
      </div>

      {/* ── Contact ── */}
      <div id="contact">
        <ContactSection />
      </div>

      {/* ── Premium Footer ── */}
      <PremiumFooter
        onSubscriptionClick={() => document.getElementById('subscription')?.scrollIntoView({ behavior: 'smooth' })}
        onLocationClick={() => document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' })}
        onLoginClick={() => setView('signin')}
      />
    </div>
  );
}
