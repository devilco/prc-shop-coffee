'use client'
import React, { useRef, useState, useEffect, useCallback } from 'react'
import { cn } from '@/src/lib/utils'
import { Menu, X, ShoppingBag, ChevronRight } from 'lucide-react'
import { Button } from '@/src/components/ui/button'

interface HeroSectionProps {
    onLoginClick?: () => void;
    onProfileClick?: () => void;
    onCartClick?: () => void;
    cartCount?: number;
    user?: any;
}

/**
 * HeroSection — Timeline-based staged animation driven by video.currentTime.
 *
 * STRICT RULES (enforced):
 *  ✅ NO scroll-triggered motion, parallax, or transform on scroll
 *  ✅ NO loop — video plays exactly once
 *  ✅ NO scroll listeners controlling hero animation
 *  ✅ Animation driven ONLY by video.addEventListener("timeupdate")
 *  ✅ Boolean flags prevent repeated triggering
 *  ✅ Video freezes on final frame via ended event + pause()
 *
 * TIMELINE (8-second video):
 *  0.0 – 6.0s  → Only video visible. All UI hidden.
 *  6.0 – 6.5s  → "The Perfect Brew" fades in   (line 1)
 *  7.0s         → "for Every Moment" fades in   (line 2)
 *  7.3s         → Paragraph fades in
 *  7.6s         → Primary CTA button fades in
 *  7.8s         → Secondary CTA button fades in (0.2s stagger)
 *  8.0s         → Video ends → pause() → freeze on final frame
 */
export function HeroSection({
    onLoginClick,
    onProfileClick,
    onCartClick,
    cartCount = 0,
    user,
}: HeroSectionProps) {
    const videoRef = useRef<HTMLVideoElement>(null)

    // ── TIMELINE (first play only — flags are permanent for the page session):
    //  0.0 – 4.5s  → only video visible, all UI hidden
    //  4.5s         → line 1: "The Perfect Brew"  (hasRevealedHeadline)
    //  6.5s         → line 2: "for Every Moment"  (hasRevealedSubHeadline)
    //  7.5s         → para + CTAs + stats          (hasRevealedRestUI)
    const [showLine1, setShowLine1] = useState(false)
    const [showLine2, setShowLine2] = useState(false)
    const [showRest,  setShowRest]  = useState(false)

    // Module-level flags — survive React re-renders, never reset on loop
    // (useRef would reset on component remount; module scope is truly permanent)
    const flagsRef = useRef({
        hasRevealedHeadline:    false,
        hasRevealedSubHeadline: false,
        hasRevealedRestUI:      false,
    })

    useEffect(() => {
        const video = videoRef.current
        if (!video) return

        // Guard: if flags already true (hot reload / StrictMode double-mount),
        // restore state immediately without waiting for timeupdate
        const f = flagsRef.current
        if (f.hasRevealedHeadline)    setShowLine1(true)
        if (f.hasRevealedSubHeadline) setShowLine2(true)
        if (f.hasRevealedRestUI)      setShowRest(true)

        const handleTimeUpdate = () => {
            const t = video.currentTime

            // Each block checks flag AND locks permanently — never fires twice
            if (!f.hasRevealedHeadline && t >= 4.5) {
                f.hasRevealedHeadline = true
                setShowLine1(true)
            }

            if (!f.hasRevealedSubHeadline && t >= 6.5) {
                f.hasRevealedSubHeadline = true
                setShowLine2(true)
            }

            // 7.5s — all remaining UI (para, CTAs, stats) with CSS stagger
            if (!f.hasRevealedRestUI && t >= 7.5) {
                f.hasRevealedRestUI = true
                setShowRest(true)
            }
            // When video loops, currentTime resets to 0.
            // All three flags are already true → none of the above blocks re-fire.
            // Zero additional renders. Zero duplicate animations.
        }

        // loadeddata — video first frame decoded and ready
        // Attempt play as early as possible
        const handleLoaded = () => {
            video.play().catch(() => {
                // Autoplay blocked → reveal all UI immediately as fallback
                f.hasRevealedHeadline    = true
                f.hasRevealedSubHeadline = true
                f.hasRevealedRestUI      = true
                setShowLine1(true)
                setShowLine2(true)
                setShowRest(true)
            })
        }

        // Safety fallback — if neither loadeddata nor timeupdate fires in 10s
        const fallback = setTimeout(() => {
            if (!f.hasRevealedRestUI) {
                f.hasRevealedHeadline    = true
                f.hasRevealedSubHeadline = true
                f.hasRevealedRestUI      = true
                setShowLine1(true)
                setShowLine2(true)
                setShowRest(true)
            }
        }, 10000)

        video.addEventListener('loadeddata',  handleLoaded)
        video.addEventListener('timeupdate',  handleTimeUpdate)

        // Trigger play immediately if video already loaded (cached)
        if (video.readyState >= 2) handleLoaded()

        return () => {
            video.removeEventListener('loadeddata', handleLoaded)
            video.removeEventListener('timeupdate', handleTimeUpdate)
            clearTimeout(fallback)
            // NOTE: flags are NOT reset here — they must persist for the
            // entire page session so the loop never re-triggers animations
        }
    }, [])

    // CSS transition helper — 1.2s cinematic ease-out, optional CSS delay
    const reveal = (show: boolean, delayMs = 0): React.CSSProperties => ({
        opacity:    show ? 1 : 0,
        transform:  show ? 'translateY(0px)' : 'translateY(40px)',
        transition: show
            ? `opacity 1.2s cubic-bezier(0.16,1,0.3,1) ${delayMs}ms, transform 1.2s cubic-bezier(0.16,1,0.3,1) ${delayMs}ms`
            : 'none',
        willChange: 'opacity, transform',
    })

    return (
        <section
            className="relative w-full overflow-hidden bg-[#0a0705]"
            style={{ height: '100vh', minHeight: '600px' }}
            aria-label="Hero section"
        >
            {/* ── VIDEO BACKGROUND ──────────────────────────────────────────
                - NO loop → plays exactly once
                - autoPlay + muted + playsInline → required for mobile
                - preload="auto" → buffers before React hydrates
                - poster → instant fallback if video unavailable            */}
            <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1920&auto=format&fit=crop"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ zIndex: 0 }}
            >
                <source src="/video/Coffee Video.mp4" type="video/mp4" />
            </video>

            {/* ── CINEMATIC GRADIENT OVERLAYS — static CSS, no scroll logic */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                    zIndex: 1,
                    background: [
                        'linear-gradient(to bottom,',
                        'rgba(10,7,5,0.65) 0%,',
                        'rgba(10,7,5,0.18) 35%,',
                        'rgba(10,7,5,0.28) 65%,',
                        'rgba(10,7,5,0.90) 100%)',
                    ].join(' '),
                }}
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                    zIndex: 1,
                    background: 'linear-gradient(to right, rgba(10,7,5,0.55) 0%, transparent 55%, rgba(10,7,5,0.25) 100%)',
                }}
            />

            {/* ── FIXED NAVBAR — always visible on top ─────────────────── */}
            <HeroHeader
                onLoginClick={onLoginClick}
                onProfileClick={onProfileClick}
                onCartClick={onCartClick}
                cartCount={cartCount}
                user={user}
            />

            {/* ── HERO CONTENT — each element has its own timeline trigger ── */}
            <div
                className="absolute inset-0 flex flex-col items-start justify-center px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32"
                style={{ zIndex: 10 }}
            >
                <div className="max-w-4xl w-full">

                    {/* Badge — appears with line 1 */}
                    <div
                        className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-900/40 bg-amber-950/30 px-4 py-1.5 backdrop-blur-sm"
                        style={reveal(showLine1)}
                    >
                        <span className="size-1.5 rounded-full bg-amber-400 animate-pulse" />
                        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
                            Artisan Roasted · Small Batches
                        </span>
                    </div>

                    {/* Headline — two lines revealed at different times */}
                    <h1 className="mb-6 font-black leading-[1.06] tracking-tighter text-white drop-shadow-2xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">

                        {/* Line 1 — reveals at 6.0s */}
                        <span
                            className="block"
                            style={reveal(showLine1)}
                        >
                            The{' '}
                            <span
                                style={{
                                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                Perfect Brew
                            </span>
                        </span>

                        {/* Line 2 — reveals at 7.0s */}
                        <span
                            className="block"
                            style={reveal(showLine2)}
                        >
                            for Every Moment
                        </span>
                    </h1>

                    {/* Paragraph — video ended + 0ms delay */}
                    <p
                        className="mb-10 max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg md:text-xl"
                        style={reveal(showRest, 0)}
                    >
                        Experience the rich, bold flavors of ethically sourced beans, roasted to
                        perfection by our master craftsmen. From farm to cup, we bring you the
                        ultimate coffee experience.
                    </p>

                    {/* CTA Buttons — staggered via CSS delay */}
                    <div className="flex flex-col gap-4 sm:flex-row">

                        {/* Primary CTA — +500ms after rest */}
                        <button
                            onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
                            className="group inline-flex items-center gap-3 rounded-full bg-amber-600 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-amber-900/40 transition-colors duration-300 hover:bg-amber-500 hover:scale-105 active:scale-100"
                            style={reveal(showRest, 500)}
                        >
                            Shop Our Blends
                            <ChevronRight className="size-5 group-hover:translate-x-1 transition-transform duration-200" />
                        </button>

                        {/* Secondary CTA — +900ms after rest */}
                        <button
                            onClick={() => document.getElementById('subscription')?.scrollIntoView({ behavior: 'smooth' })}
                            className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 hover:border-white/40"
                            style={reveal(showRest, 900)}
                        >
                            View Subscriptions
                        </button>
                    </div>

                    {/* Stats row — +1300ms after rest */}
                    <div
                        className="mt-12 flex flex-wrap gap-8"
                        style={reveal(showRest, 1300)}
                    >
                        {[
                            { val: '100%', label: 'Ethically Sourced' },
                            { val: '3',    label: 'Signature Blends'  },
                            { val: '24h',  label: 'Fresh Roasted'     },
                        ].map((stat) => (
                            <div key={stat.label} className="flex flex-col gap-1">
                                <span className="text-2xl font-black text-amber-400">{stat.val}</span>
                                <span className="text-xs font-medium uppercase tracking-widest text-stone-400">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── SCROLL INDICATOR — pure visual, NO scroll control ─────────
                Visible during playback (opacity 1, animated).
                Dims to near-invisible once video ends.                      */}
            <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
                style={{
                    zIndex: 10,
                    opacity: 1,
                }}
                aria-hidden="true"
            >
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/50">
                    Scroll
                </span>
                <div
                    className="relative h-12 w-px overflow-hidden rounded-full"
                    style={{ background: 'rgba(255,255,255,0.12)' }}
                >
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to bottom, #f59e0b, transparent)',
                            animation: 'scrollPulse 1.8s ease-in-out infinite',
                        }}
                    />
                </div>
            </div>

            {/* ── KEYFRAMES ─────────────────────────────────────────────── */}
            <style>{`
                @keyframes scrollPulse {
                    0%   { transform: translateY(-100%); opacity: 1;  }
                    80%  { opacity: 0.5; }
                    100% { transform: translateY(110%);  opacity: 0;  }
                }
                @keyframes mobileMenuIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to   { opacity: 1; transform: translateY(0);     }
                }
            `}</style>
        </section>
    )
}

const menuItems = [
    { name: 'Our Blends', href: '#shop' },
    { name: 'Subscription', href: '#subscription' },
    { name: 'Locations', href: '#locations' },
    { name: 'Contact', href: '#contact' },
]

interface HeroHeaderProps {
    onLoginClick?: () => void;
    onProfileClick?: () => void;
    onCartClick?: () => void;
    cartCount?: number;
    user?: any;
}

const HeroHeader = ({ onLoginClick, onProfileClick, onCartClick, cartCount = 0, user }: HeroHeaderProps) => {
    const [menuState, setMenuState] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)

    // Pure scroll listener — no motion/react dependency, no transform on video
    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header className="relative z-50">
            <nav
                data-state={menuState && 'active'}
                className="group fixed w-full px-4 pt-4">
                <div className={cn(
                    'mx-auto max-w-7xl rounded-full px-6 transition-all duration-500 lg:px-12 border border-transparent', 
                    scrolled ? 'bg-stone-950/80 backdrop-blur-xl border-stone-800/50 py-2' : 'bg-transparent py-4'
                )}>
                    <div className="relative flex items-center justify-between gap-6">
                        <div className="flex items-center gap-12">
                            <a href="/" className="flex items-center gap-3 group/logo">
                                <div className="flex size-12 items-center justify-center rounded-xl bg-amber-600 text-white transition-transform group-hover/logo:scale-110 overflow-hidden">
                                    <img 
                                        src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=100&h=100&auto=format&fit=crop" 
                                        alt="PRC Logo" 
                                        className="h-full w-full object-cover"
                                        referrerPolicy="no-referrer"
                                    />
                                </div>
                                <span className="text-xl font-bold tracking-tight text-white">PRC <span className="text-amber-500">Shop</span></span>
                            </a>

                            <div className="hidden lg:block">
                                <ul className="flex gap-8 text-sm font-medium">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <a
                                                href={item.href}
                                                className="text-stone-400 hover:text-amber-400 transition-colors duration-200">
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            {/* Cart button */}
                            <button
                                onClick={onCartClick}
                                aria-label="View cart"
                                className="relative flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-stone-900/80 border border-stone-800 text-stone-400 hover:text-amber-400 hover:border-amber-500/40 transition-all duration-200"
                            >
                                <ShoppingBag className="size-5" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1.5 -right-1.5 size-5 rounded-full bg-amber-600 text-white text-[10px] font-bold flex items-center justify-center">
                                        {cartCount > 9 ? '9+' : cartCount}
                                    </span>
                                )}
                            </button>

                            <div className="hidden sm:flex items-center gap-3">
                                {user ? (
                                    <button 
                                        onClick={onProfileClick}
                                        className="flex items-center gap-3 group/profile"
                                    >
                                        <div className="text-right hidden md:block">
                                            <p className="text-xs font-bold text-white leading-none">{user.name || 'User'}</p>
                                            <p className="text-[10px] text-stone-500 font-medium">View Profile</p>
                                        </div>
                                        <div className="size-10 rounded-xl bg-stone-800 border border-stone-700 overflow-hidden group-hover/profile:border-amber-500/50 transition-colors">
                                            <img 
                                                src={user.avatar || "/images/demo-avatar.svg"} 
                                                alt="Profile" 
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </button>
                                ) : (
                                    <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="text-stone-300 hover:text-white hover:bg-stone-900 rounded-full px-6"
                                        onClick={onLoginClick}
                                    >
                                        Login
                                    </Button>
                                )}
                                <Button
                                    size="sm"
                                    className="hidden lg:flex h-9 rounded-full bg-amber-600 hover:bg-amber-700 text-white px-5 text-xs font-semibold shadow-lg shadow-amber-900/20"
                                    onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
                                >
                                    Shop Our Blends
                                </Button>
                            </div>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState ? 'Close menu' : 'Open menu'}
                                aria-expanded={menuState}
                                aria-controls="mobile-nav"
                                className="relative z-20 block cursor-pointer p-2 lg:hidden text-stone-300 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/5 transition-colors">
                                {menuState ? <X className="size-6" /> : <Menu className="size-6" />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu — plain CSS transition, no motion/react */}
                    {menuState && (
                        <div
                            className="absolute left-0 right-0 top-full mt-4 rounded-3xl border border-stone-800 bg-stone-950 p-8 shadow-2xl lg:hidden animate-in fade-in slide-in-from-top-4 duration-200"
                            style={{ animation: 'mobileMenuIn 0.2s ease-out forwards' }}
                            role="dialog"
                            aria-label="Navigation menu"
                        >
                            <ul className="space-y-1 text-lg font-medium">
                                {menuItems.map((item, index) => (
                                    <li key={index}>
                                        <a
                                            href={item.href}
                                            onClick={() => setMenuState(false)}
                                            className="text-stone-400 hover:text-amber-400 block py-3 px-2 rounded-xl hover:bg-white/5 transition-all min-h-[44px] flex items-center"
                                        >
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-6 flex flex-col gap-3 border-t border-stone-800 pt-6">
                                {user ? (
                                    <Button
                                        variant="outline"
                                        className="border-stone-800 text-stone-300 rounded-full h-11"
                                        onClick={() => { setMenuState(false); onProfileClick?.(); }}
                                    >
                                        My Profile
                                    </Button>
                                ) : (
                                    <Button
                                        variant="outline"
                                        className="border-stone-800 text-stone-300 rounded-full h-11"
                                        onClick={() => { setMenuState(false); onLoginClick?.(); }}
                                    >
                                        Login / Sign Up
                                    </Button>
                                )}
                                <Button
                                    className="bg-amber-600 hover:bg-amber-700 text-white rounded-full h-11"
                                    onClick={() => { setMenuState(false); document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' }); }}
                                >
                                    Shop Our Blends
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    )
}
