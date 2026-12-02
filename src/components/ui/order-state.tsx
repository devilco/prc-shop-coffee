"use client"

import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface OrderStateProps extends React.HTMLAttributes<HTMLUListElement> {
  states: {
    status: string
    icon: React.ReactNode
    description: string
    isActive: boolean
  }[]
}

const OrderState = React.forwardRef<HTMLUListElement, OrderStateProps>(
  ({ states, className, ...props }, ref) => {
    return (
      <ul
        ref={ref}
        className={cn(
          "grid w-full grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5",
          className
        )}
        {...props}
      >
        {states.map((state) => (
          <li
            key={state.status}
            className={cn(
              "flex items-center gap-3 rounded-2xl border p-3 transition-all duration-300",
              state.isActive
                ? "bg-amber-600/10 border-amber-600/50 text-amber-500"
                : "bg-stone-900/50 border-stone-800 text-stone-500"
            )}
          >
            <span
              className={cn(
                "rounded-xl p-2.5 transition-colors duration-300",
                state.isActive
                  ? "bg-amber-600 text-white"
                  : "bg-stone-800 text-stone-600"
              )}
            >
              {state.icon}
            </span>
            <div className="min-w-0">
              <p className={cn(
                "text-sm font-bold truncate",
                state.isActive ? "text-white" : "text-stone-400"
              )}>{state.status}</p>
              <p
                className={cn(
                  "text-[10px] font-medium leading-tight",
                  state.isActive
                    ? "text-amber-500/80"
                    : "text-stone-600"
                )}
              >
                {state.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    )
  }
)

OrderState.displayName = "OrderState"

export { OrderState }
