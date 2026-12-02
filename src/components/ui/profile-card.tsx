"use client"

import React, { useState, useEffect, useRef } from "react"
import { Instagram, Twitter, LogOut } from "lucide-react"
import { cn } from "@/src/lib/utils"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"

interface ProfileCardProps {
  name?: string
  title?: string
  avatarUrl?: string
  backgroundUrl?: string
  likes?: number
  posts?: number
  views?: number
  instagramUrl?: string
  twitterUrl?: string
  threadsUrl?: string
  onLogout?: () => void
}

export function ProfileCard({
  name = "Coffee Lover",
  title = "Passionate about artisan roasts and specialty coffee.",
  avatarUrl = "/images/demo-avatar.svg",
  backgroundUrl = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop",
  likes = 0,
  posts = 0,
  views = 0,
  instagramUrl = "https://example.com/prc-shop-demo",
  twitterUrl = "https://example.com/prc-shop-demo",
  threadsUrl = "https://example.com/prc-shop-demo",
  onLogout,
}: ProfileCardProps) {
  const [isFollowing, setIsFollowing] = useState(false)
  const [expProgress, setExpProgress] = useState(0)
  const [animatedLikes, setAnimatedLikes] = useState(0)
  const [animatedPosts, setAnimatedPosts] = useState(0)
  const [animatedViews, setAnimatedViews] = useState(0)

  // 3D Tilt Effect
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  // Animate experience bar — properly cleans up both timeout and interval
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null
    const timer = setTimeout(() => {
      interval = setInterval(() => {
        setExpProgress((prev) => {
          if (prev >= 65) {
            if (interval) clearInterval(interval)
            return 65
          }
          return prev + 1
        })
      }, 20)
    }, 300)
    return () => {
      clearTimeout(timer)
      if (interval) clearInterval(interval)
    }
  }, [])

  // Animate counters — properly cleans up both timeout and interval
  useEffect(() => {
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps

    const likesIncrement = likes / steps
    const postsIncrement = posts / steps
    const viewsIncrement = views / steps

    let currentStep = 0
    let interval: ReturnType<typeof setInterval> | null = null

    const timer = setTimeout(() => {
      interval = setInterval(() => {
        currentStep++
        setAnimatedLikes(Math.min(Math.floor(likesIncrement * currentStep), likes))
        setAnimatedPosts(Math.min(Math.floor(postsIncrement * currentStep), posts))
        setAnimatedViews(Math.min(Math.floor(viewsIncrement * currentStep), views))

        if (currentStep >= steps) {
          if (interval) clearInterval(interval)
        }
      }, stepDuration)
    }, 500)

    return () => {
      clearTimeout(timer)
      if (interval) clearInterval(interval)
    }
  }, [likes, posts, views])

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`
    }
    return num.toString()
  }

  return (
    <motion.div 
      className="w-full max-w-md mx-auto perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
    >
      <div className="bg-stone-900/50 border border-stone-800 rounded-[2rem] shadow-2xl overflow-hidden backdrop-blur-xl relative">
        {/* Shine effect */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Header with background */}
        <div className="relative h-40 overflow-hidden">
          <img
            src={backgroundUrl || "/placeholder.svg"}
            alt="Background"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-stone-900/80"></div>

          {/* Logout button */}
          <button
            onClick={onLogout}
            className="absolute top-4 right-4 rounded-full p-2 bg-stone-950/50 text-stone-400 hover:text-white hover:bg-red-900/30 transition-all duration-300 border border-stone-800"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>

        {/* Profile content */}
        <div className="px-8 pb-8 -mt-12 relative z-10">
          {/* Avatar */}
          <div className="relative w-24 h-24 mb-6">
            <div className="w-full h-full rounded-3xl border-4 border-stone-900 overflow-hidden bg-stone-800 shadow-2xl">
              <img src={avatarUrl || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Experience bar */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs text-stone-500 font-bold uppercase tracking-widest">Coffee Exp.</span>
              <div className="flex-1 h-1.5 bg-stone-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-600 to-amber-400 transition-all duration-1000 ease-out"
                  style={{ width: `${expProgress}%` }}
                />
              </div>
              <span className="text-xs text-amber-500 font-bold">{expProgress}%</span>
            </div>
          </div>

          {/* Name and title */}
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">{name}</h2>
          <p className="text-stone-400 text-sm leading-relaxed mb-8 font-medium">{title}</p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-8 py-6 border-y border-stone-800/50">
            <div className="text-center">
              <div className="text-xl font-bold text-white mb-1">{formatNumber(animatedLikes)}</div>
              <div className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">Likes</div>
            </div>
            <div className="text-center border-x border-stone-800/50">
              <div className="text-xl font-bold text-white mb-1">{animatedPosts}</div>
              <div className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">Orders</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-white mb-1">{formatNumber(animatedViews)}</div>
              <div className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">Views</div>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex justify-center gap-10">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-stone-800/50 hover:bg-amber-600/20 hover:text-amber-500 rounded-2xl transition-all duration-300 text-stone-400"
              aria-label="Instagram Profile"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href={twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-stone-800/50 hover:bg-amber-600/20 hover:text-amber-500 rounded-2xl transition-all duration-300 text-stone-400"
              aria-label="Twitter Profile"
            >
              <Twitter className="w-6 h-6" />
            </a>
            <button
              onClick={() => setIsFollowing(!isFollowing)}
              className={cn(
                "px-8 py-3 rounded-2xl font-bold text-sm transition-all duration-300",
                isFollowing 
                  ? "bg-stone-800 text-stone-300 border border-stone-700" 
                  : "bg-amber-600 text-white hover:bg-amber-700 shadow-lg shadow-amber-900/20"
              )}
            >
              {isFollowing ? "Following" : "Follow"}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
